import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import worker from '../worker.mjs';
const read=p=>fs.readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
const context=vm.createContext({});vm.runInContext(read('world.js'),context);const api=context.ItsMeWorld;
assert.equal(api.scenes.length,3);assert.equal(api.validate(api.empty()).version,1);
const photo='data:image/jpeg;base64,AAAA';
const backup={version:1,photos:[{name:'Home',image:photo,spots:[{word:'train',x:25,y:70}]}],stories:[{name:'My day',lines:[['I','want','train']]}]};
assert.equal(api.validate(backup).photos[0].spots[0].word,'train');
for(const bad of [{...backup,version:9},{...backup,photos:[{...backup.photos[0],image:'https://example.com/a'}]},{...backup,photos:[{...backup.photos[0],spots:[{word:'x',x:999,y:50}]}]},{...backup,stories:[{name:'x',lines:[[]]}]}])assert.throws(()=>api.validate(bad));
for(const [route,path] of [['/world.js','world.js'],['/world.css','world.css'],['/','index.html'],['/app.js','app.js'],['/sw.js','sw.js']]){const r=await worker.fetch(new Request('https://itsme.parkr.design'+route));assert.equal(r.status,200);assert.equal(await r.text(),read(path))}
assert(read('index.html').includes('data-mode="life"'));assert(read('index.html').includes('data-mode="stories"'));assert(read('app.js').includes("phrase.push(...items)"));assert(!/\bfetch\s*\(|getUserMedia|WebSocket|sendBeacon/.test(read('world.js')));
console.log('PASS: world scene definitions, local backup validation, shared composer wiring and Worker parity');