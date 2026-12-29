import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createServer} from 'vite';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {sitePages,pageMetadata} from '../src/routes.js';

const root=new URL('../',import.meta.url);
const template=await readFile(new URL('dist/index.html',root),'utf8');
const vite=await createServer({server:{middlewareMode:true},appType:'custom'});
const escape=text=>text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
try{
  const {default:App}=await vite.ssrLoadModule('/src/App.jsx');
  for(const page of [...sitePages,{path:'/not-found'}]){
    const metadata=pageMetadata(page.path);
    const markup=renderToString(React.createElement(App,{initialPath:page.path}));
    let html=template.replace('<div id="root"></div>',()=>`<div id="root">${markup}</div>`);
    html=html.replace(/<title>[^<]*<\/title>/,`<title>${escape(metadata.title)} | GEMS Salon</title>`);
    html=html.replace(/(<meta name="description" content=")[^"]*("\s*\/?>)/,`$1${escape(metadata.description)}$2`);
    const directory=new URL(`dist${page.path==='/'?'':page.path}/`,root);
    await mkdir(directory,{recursive:true});
    await writeFile(new URL('index.html',directory),html);
    if(page.path==='/not-found')await writeFile(new URL('dist/404.html',root),html);
  }
  console.log(`Rendered ${sitePages.length} distinct pages and a 404 page with direct URL support.`);
}finally{await vite.close();}
