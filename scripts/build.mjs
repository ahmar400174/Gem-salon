import {spawnSync} from 'node:child_process';
const result=spawnSync(process.execPath,['node_modules/vite/bin/vite.js','build'],{stdio:'inherit'});
if(result.status!==0)process.exit(result.status||1);
await import('./standalone.mjs');
await import('./render-pages.mjs');
