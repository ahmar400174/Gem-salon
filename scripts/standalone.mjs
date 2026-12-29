import {readFile,writeFile,readdir} from 'node:fs/promises';
import {join} from 'node:path';

const root=new URL('../',import.meta.url);
const dist=new URL('dist/',root);
let html=await readFile(new URL('index.html',dist),'utf8');
const script=html.match(/<script[^>]+src="([^"]+)"[^>]*><\/script>/)?.[1];
const stylesheet=html.match(/<link[^>]+href="([^"]+\.css)"[^>]*>/)?.[1];
if(!script||!stylesheet)throw new Error('Expected bundled JS and CSS in the Vite output.');
let js=await readFile(new URL(script.slice(1),dist),'utf8');
let css=await readFile(new URL(stylesheet.slice(1),dist),'utf8');
const licenses=await Promise.all(['OFL-Cormorant.txt','OFL-Geist.txt'].map(name=>readFile(new URL(`public/fonts/${name}`,root),'utf8')));
const assets={};
for(const name of await readdir(new URL('public/images/',root))){
  if(!name.endsWith('.webp'))continue;
  assets[name.slice(0,-5)]='data:image/webp;base64,'+(await readFile(new URL(join('public/images',name).replaceAll('\\','/'),root))).toString('base64');
}
assets.logo='data:image/jpeg;base64,'+(await readFile(new URL('public/images/gems-original-logo.jpeg',root))).toString('base64');
for(const name of ['cormorant.woff2','cormorant-italic.woff2','geist.woff2']){
  const font='data:font/woff2;base64,'+(await readFile(new URL(`public/fonts/${name}`,root))).toString('base64');
  css=css.replaceAll(`/fonts/${name}`,font);
}
html=html.replace(/<link[^>]+rel="preload"[^>]*>/g,'');
html=html.replace('/images/gems-original-logo.jpeg','data:,');
html=html.replace(/<script[^>]+src="[^"]+"[^>]*><\/script>/,()=>`<script>globalThis.__GEMS_ASSETS__=${JSON.stringify(assets)};document.querySelector('link[rel="icon"]').href=globalThis.__GEMS_ASSETS__.logo;</script><script type="module">${js.replaceAll('</script','<\\/script')}</script>`);
html=html.replace(/<link[^>]+href="[^"]+\.css"[^>]*>/,()=>`<style>${css}</style>`);
html=html.replace('crossorigin','');
html=html.replace('</head>',`<!-- Embedded font licenses\n${licenses.join('\n\n').replaceAll('--','- -')}\n-->\n</head>`);
await writeFile(new URL('GEMS-client-preview.html',root),html);
console.log(`Portable client demo: GEMS-client-preview.html (${Math.round(Buffer.byteLength(html)/1024)} KB). Open directly in Chrome or Edge; no server required.`);
