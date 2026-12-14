const CACHE='itsme-family-v26';const ASSETS=['/','/style.css?v=17','/app.js?v=26','/symbols.js?v=22','/style.css?v=22','/symbol-credits/','/visual-library/','/visual-library.js?v=22','/unified-visuals.js?v=22','/open-source/','/world.js?v=26','/world.css?v=23',"/symbols/mulberry/1135.svg","/symbols/mulberry/1096.svg","/symbols/mulberry/2436.svg","/symbols/mulberry/1681.svg","/symbols/mulberry/2029.svg","/symbols/mulberry/2148.svg","/symbols/mulberry/1862.svg","/symbols/mulberry/2706.svg","/symbols/mulberry/3160.svg","/symbols/mulberry/2280.svg","/symbols/mulberry/1778.svg","/symbols/mulberry/2657.svg","/symbols/mulberry/3088.svg","/symbols/mulberry/1039.svg","/symbols/mulberry/3022.svg","/symbols/mulberry/2848.svg","/symbols/mulberry/3208.svg","/symbols/mulberry/264.svg","/symbols/mulberry/345.svg","/symbols/mulberry/2612.svg","/symbols/mulberry/2332.svg","/symbols/mulberry/2168.svg","/symbols/mulberry/2165.svg","/symbols/mulberry/979.svg","/symbols/mulberry/3332.svg","/symbols/mulberry/2107.svg","/symbols/mulberry/134.svg","/symbols/mulberry/200.svg","/symbols/mulberry/2418.svg","/symbols/mulberry/2303.svg","/symbols/mulberry/395.svg","/symbols/mulberry/3198.svg","/symbols/mulberry/196.svg","/symbols/mulberry/454.svg","/symbols/mulberry/3314.svg","/symbols/mulberry/1819.svg",'/manifest.webmanifest','/icon-192.png','/icon-512.png','/privacy','/contribute','/research','/research-policy','/research.js?v=17','/research.css?v=17','/about/','/about.css','/about.js','/sovereign.mjs'];
const PACK='itsme-mulberry-fa94a93-v1';
const LEGACY='itsme-family-v25';
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{await cache.addAll(ASSETS.map(path=>new Request(path,{cache:'reload'})));}
 catch(error){await caches.delete(CACHE);throw error}
 // A waiting release is activated only after the running app declares itself idle.
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 // Keep the prior release for any old pages that still request its versioned assets.
 await self.clients.claim();
 for(const key of await caches.keys())if(key.startsWith('itsme-family-')&&![CACHE,LEGACY,'itsme-family-v24','itsme-family-v23','itsme-family-v22'].includes(key))await caches.delete(key);
})()));
self.addEventListener('message',e=>{
 if(e.data?.type!=='ACTIVATE_RELEASE')return;
 e.waitUntil((async()=>{
  const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  // Multiple open app windows may have unsaved communication. Wait for natural activation.
  if(windows.length<=1&&e.source&&windows.some(w=>w.id===e.source.id))await self.skipWaiting();
 })());
});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 const key=u.pathname+u.search;
 if(e.request.mode==='navigate'){
  e.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   const local=await cache.match(e.request)||await cache.match(u.pathname)||await cache.match(u.pathname.endsWith('/')?u.pathname:u.pathname+'/');
   if(local)return local;
   try{return await fetch(e.request)}catch{return new Response('This page is not available offline. Return to the installed communication board.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}
  })());return;
 }
 if(/^\/symbols\/mulberry\/\d+\.svg$/.test(u.pathname)&&!u.search){
  e.respondWith((async()=>await (await caches.open(CACHE)).match(e.request)||await (await caches.open(PACK)).match(e.request)||fetch(e.request))());return;
 }
 if(ASSETS.includes(key)||/\?v=\d+$/.test(u.search)){
  e.respondWith((async()=>await (await caches.open(CACHE)).match(e.request)||await (await caches.open(LEGACY)).match(e.request)||await (await caches.open('itsme-family-v24')).match(e.request)||await (await caches.open('itsme-family-v23')).match(e.request)||await (await caches.open('itsme-family-v22')).match(e.request)||fetch(e.request))());
 }
});
