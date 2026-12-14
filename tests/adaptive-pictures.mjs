import assert from 'node:assert/strict';
import fs from 'node:fs';
const app=fs.readFileSync(new URL('../public/app.js',import.meta.url),'utf8');
const source=app.slice(app.indexOf("const ADAPTIVE_KEY="),app.indexOf("function refreshAdaptive()"));
function verifyAdaptive(source,check){
 const store=new Map(),messages=[];const localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)};
 const safePhoto=v=>typeof v==='string'&&/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(v);
 const sourceForBackup=v=>v?.provider==='test'?{provider:'test',author:'Author',license:'CC BY'}:null;
 const toast=t=>messages.push(t);
 const init=()=>new Function('localStorage','safePhoto','sourceForBackup','toast',source+'\nreturn {adaptiveKey,adaptiveChoice,adaptiveVisual,saveAdaptive,adaptiveQueries};')(localStorage,safePhoto,sourceForBackup,toast);
 let api=init();const image='data:image/png;base64,AAAA',image2='data:image/png;base64,BBBB';
 check(api.adaptiveKey('  My  Word ')==='my word','normalized exact word');
 check(api.saveAdaptive('wave hello',image,{provider:'test'}),'save gesture picture');
 check(api.adaptiveVisual({word:'wave hello',symbol:'👋'}).photo===image,'gesture renders saved picture');
 check(api.adaptiveVisual({word:'wave hello',photo:image2}).photo===image2,'personal picture priority');
 check(!api.adaptiveVisual({word:'wave goodbye'}).photo,'no inferred meaning');
 check(api.adaptiveQueries('wave hello').includes('wave'),'local gesture search cue');
 check(api.adaptiveQueries('I want a train').includes('train'),'local phrase cue');
 check(api.saveAdaptive('I want a train',image,null),'arbitrary phrase photo');
 check(api.adaptiveVisual({word:'I want a train',symbol:'Aa'}).word==='I want a train','word preserved');
 check(!api.saveAdaptive('train','https://example.com/p.png',null),'remote URL rejected');
 check(!api.saveAdaptive('train',image,{provider:'unknown'}),'invalid attribution rejected');
 api=init();check(api.adaptiveChoice('WAVE HELLO').attribution.license==='CC BY','persistence and attribution');
 check(api.saveAdaptive('wave hello','',null)&&!api.adaptiveChoice('wave hello'),'restore original');
 check(!!api.adaptiveChoice('I want a train'),'unrelated choices unchanged');
}
verifyAdaptive(source,(v,m)=>assert.ok(v,m));
console.log('PASS: adaptive choice persistence, gestures, exact words, safe photos and original picture priority');
