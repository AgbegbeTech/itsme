import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import worker from '../worker.mjs';
const read=p=>fs.readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
for(const p of ['about.js','sovereign.mjs']){
  const source=read(p);
  execFileSync(process.execPath,['--input-type=module','--check'],{input:source});
}
const routes=[['/','index.html','text/html'],['/about','about/index.html','text/html'],['/about/','about/index.html','text/html'],['/about.css','about.css','text/css'],['/about.js','about.js','application/javascript'],['/sovereign.mjs','sovereign.mjs','application/javascript'],['/sw.js','sw.js','application/javascript']];
for(const [route,path,mime] of routes){
  const r=await worker.fetch(new Request('https://itsme.parkr.design'+route));
  assert.equal(r.status,200,route);
  assert(r.headers.get('content-type').startsWith(mime),route);
  assert.equal(await r.text(),read(path),route+' bundle drift');
  assert(r.headers.get('permissions-policy').includes('camera=()'));
  assert(r.headers.get('permissions-policy').includes('microphone=()'));
}
const html=read('about/index.html'),js=read('about.js'),sw=read('sw.js');
for(const id of ['grant','revoke','infer','external','verify','export','delete','events','live','sample'])assert(html.includes('id="'+id+'"'),id);
for(const path of ['/about/','/about.css','/about.js','/sovereign.mjs'])assert(sw.includes(path),path);
assert(!/\bfetch\s*\(|getUserMedia|WebSocket|sendBeacon/.test(js));
assert.equal((await worker.fetch(new Request('https://itsme.parkr.design/about',{method:'POST'}))).status,405);
assert.equal((await worker.fetch(new Request('https://itsme.parkr.design/nonexistent'))).status,404);
console.log('PASS: v2 routes, exact Worker parity, restrictive sensor policy, PWA cache and module syntax');
