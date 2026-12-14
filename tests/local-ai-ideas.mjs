import assert from 'node:assert/strict';
import fs from 'node:fs';
const app=fs.readFileSync(new URL('../public/app.js',import.meta.url),'utf8');
const source=app.slice(app.indexOf("function parseSearchIdeas("),app.indexOf("function attachLocalPictureIdeas("));
async function verifyAI(source,check){
 const adaptiveKey=w=>w.toLowerCase().trim().replace(/\s+/g,' ');
 const {parseSearchIdeas,localPictureIdeas}=new Function('adaptiveKey',source+'\nreturn {parseSearchIdeas,localPictureIdeas}')(adaptiveKey);
 const rejects=async fn=>{try{await fn();return false}catch{return true}};
 check(JSON.stringify(parseSearchIdeas('["train","toy train","TRAIN"]','choo choo'))==='["train","toy train"]','deduplication');
 check(parseSearchIdeas('["apple"]','apple').length===0,'original not repeated');
 for(const invalid of ['{}','["one","two","three","four","five"]','["<script>"]','[1]','["'+('a'.repeat(61))+'"]','not json'])check(await rejects(()=>parseSearchIdeas(invalid,'x')),'reject invalid output');
 let create=0,destroy=0,prompt=0;
 const runtime={availability:async()=>'available',create:async()=>{create++;return {prompt:async()=>{prompt++;return '["toy train","railway"]'},destroy:()=>destroy++}}};
 const result=await localPictureIdeas('choo choo',{runtime});check(result.length===2&&create===1&&prompt===1&&destroy===1,'ready runtime called and disposed');
 check(await rejects(()=>localPictureIdeas('hello',{runtime:{...runtime,availability:async()=>'downloadable'}}))&&create===1,'never downloads automatically');
 check(await rejects(()=>localPictureIdeas('hello',{runtime:{}})),'unsupported fallback');
 check(await rejects(()=>localPictureIdeas('hello',{runtime,signal:{aborted:true}}))&&create===1,'cancel before create');
 const bad={...runtime,create:async()=>({prompt:async()=>'bad',destroy:()=>destroy++})};
 check(await rejects(()=>localPictureIdeas('hello',{runtime:bad}))&&destroy===2,'invalid model output still destroys session');
}
await verifyAI(source,(v,m)=>assert.ok(v,m));
console.log('PASS: local AI readiness, strict output, cancellation and cleanup');
