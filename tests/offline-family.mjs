import assert from 'node:assert/strict';
import fs from 'node:fs';
const source=fs.readFileSync(new URL('../public/sw.js',import.meta.url),'utf8');
async function verifyOffline(source,check){
 const origin='https://itsme.parkr.design',stores=new Map(),events={},state={fail:false,fetches:0,skips:0,claims:0,windows:[{id:'a'}]};
 class URL{constructor(url,base=origin){this.href=url.startsWith('/')?base+url:url;const m=this.href.match(/^(https?:\/\/[^/]+)([^?]*)(\?.*)?$/);if(!m)throw Error('invalid URL');this.origin=m[1];this.pathname=m[2]||'/';this.search=m[3]||''}}
 const key=r=>new URL(typeof r==='string'?r:r.url,origin).pathname+new URL(typeof r==='string'?r:r.url,origin).search;
 const cacheFor=name=>{if(!stores.has(name))stores.set(name,new Map());const m=stores.get(name);return {match:async r=>m.get(key(r)),addAll:async rs=>{if(state.fail)throw Error('Offline');for(const r of rs)m.set(key(r),'cached '+key(r))}}};
 const caches={open:async n=>cacheFor(n),keys:async()=>[...stores.keys()],delete:async n=>stores.delete(n)};
 const self={location:{origin},addEventListener:(k,f)=>events[k]=f,skipWaiting:async()=>{state.skips++},clients:{claim:async()=>{state.claims++},matchAll:async()=>state.windows}};
 class Request{constructor(url){this.url=new URL(url,origin).href}}
 class Response{constructor(body,opts){this.body=body;this.status=opts.status}}
 const fetch=async()=>{state.fetches++;throw Error('Offline')};
 new Function('self','caches','Request','Response','fetch','URL',source)(self,caches,Request,Response,fetch,URL);
 const run=async(k,props={})=>{let task;events[k]({...props,waitUntil:p=>task=p,respondWith:p=>task=p});return await task};
 await caches.open('itsme-family-v25');stores.get('itsme-family-v25').set('/app.js?v=25','old code');
 state.fail=true;let failed=false;try{await run('install')}catch{failed=true}check(failed&&!stores.has('itsme-family-v26')&&stores.has('itsme-family-v25'),'failed install preserves prior cache');
 state.fail=false;await run('install');check(stores.get('itsme-family-v26').has('/app.js?v=26'),'new version cached');check(state.skips===0,'no immediate activation');
 state.windows=[{id:'a'},{id:'b'}];await run('message',{data:{type:'ACTIVATE_RELEASE'},source:{id:'a'}});check(state.skips===0,'multiple windows do not activate');
 state.windows=[{id:'a'}];await run('message',{data:{type:'ACTIVATE_RELEASE'},source:{id:'a'}});check(state.skips===1,'idle request activates');
 await run('activate');check(state.claims===1&&stores.has('itsme-family-v25'),'prior version retained');
 const req=(path,mode='same-origin')=>({url:origin+path,method:'GET',mode});
 check(await run('fetch',{request:req('/','navigate')})==='cached /'&&state.fetches===0,'offline root cache first');
 check(await run('fetch',{request:req('/app.js?v=25')})==='old code','old asset retained');
 await caches.open('itsme-mulberry-fa94a93-v1');stores.get('itsme-mulberry-fa94a93-v1').set('/symbols/mulberry/100.svg','saved picture');
 check(await run('fetch',{request:req('/symbols/mulberry/100.svg')})==='saved picture','offline picture pack served');
 const miss=await run('fetch',{request:req('/missing','navigate')});check(miss.status===503,'unknown page explicit offline failure');
}
await verifyOffline(source,(v,m)=>assert.ok(v,m));
console.log('PASS: offline cache, failed update, idle activation, multiple windows, previous assets and picture pack');
