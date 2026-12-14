import assert from 'node:assert/strict';
import fs from 'node:fs';
import worker from '../worker.mjs';
const read=p=>fs.readFileSync(new URL('../public/'+p,import.meta.url),'utf8');
function verifyWorld(source,check){
 class Node{
  constructor(tag){this.tag=tag;this.children=[];this.textContent='';this.className='';this.attrs={};this.style={}}
  append(...items){this.children.push(...items)}
  replaceChildren(...items){this.children=items}
  setAttribute(k,v){this.attrs[k]=v}
 }
 const root={},storage=new Map(),localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},document={createElement:t=>new Node(t)};
 new Function('globalThis','localStorage','document',source)(root,localStorage,document);
 let host=new Node('section'),added=[],editor=null,messages=[];
 const api={resolve:w=>({word:w}),picture:()=>{},add:()=>{},addPhrase:s=>added.push(s),editPhrase:(s,save)=>{editor={s,save}},safePhoto:v=>/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(v),sourceForBackup:v=>v?.provider==='test'?{provider:'test',id:'1',license:'CC BY'}:null,toast:t=>messages.push(t)};
 let controller=root.ItsMeWorld.mount(host,api);
 const walk=n=>[n,...n.children.flatMap(walk)],find=t=>walk(host).find(x=>x.tag==='button'&&x.textContent===t),tiles=()=>walk(host).find(n=>n.className==='world-list phrase-grid').children;
 controller.show('phrases');check(tiles().length===6,'six fixed positions');
 tiles()[0].onclick();check(added[0].text==='No, thank you.','exact phrase selection');
 find('1. No, thank you.').onclick();check(editor.save({text:'My own expression!',cue:'train',photo:'data:image/png;base64,AAAA',attribution:{provider:'test'}}),'valid picture saved');
 check(tiles()[0].attrs['aria-label']==='My own expression!'&&tiles()[1].attrs['aria-label']==='Please stop.','adjacent position stable');
 find('1. My own expression!').onclick();check(!editor.save({text:'Bad photo',cue:'x',photo:'https://example.org/a',attribution:null}),'reject remote photo URL');
 check(tiles()[0].attrs['aria-label']==='My own expression!','failed save unchanged');
 host=new Node('section');controller=root.ItsMeWorld.mount(host,api);controller.show('phrases');check(tiles()[0].attrs['aria-label']==='My own expression!','local persistence');
 tiles()[0].onclick();check(added.at(-1).photo==='data:image/png;base64,AAAA'&&added.at(-1).attribution.license==='CC BY','photo and attribution persist');
 find('1. My own expression!').onclick();check(editor.save(null),'clear slot');
 check(tiles()[0].disabled&&tiles()[1].attrs['aria-label']==='Please stop.','clearing does not compact');
 find('Page 4').onclick();check(tiles().every(n=>n.disabled),'empty page stable');
 find('19. Add a phrase').onclick();check(editor.save({text:'A new script',cue:'',photo:'',attribution:null}),'save on page four');
 check(tiles()[0].attrs['aria-label']==='A new script'&&tiles()[1].disabled,'page four placement');
 find('19. A new script').onclick();check(editor.save({text:'  Choo  choo!  ',cue:'',photo:'',attribution:null}),'save exact whitespace');
 tiles()[0].onclick();check(added.at(-1).text==='  Choo  choo!  ','preserve exact whitespace');
 controller.show('world');check(walk(host).some(n=>n.textContent==='My World'),'existing world mode intact');
}
verifyWorld(read('world.js'),(v,m)=>assert.ok(v,m));
for(const [route,path] of [['/','index.html'],['/app.js','app.js'],['/world.js','world.js'],['/world.css','world.css'],['/sw.js','sw.js']]){const response=await worker.fetch(new Request('https://itsme.parkr.design'+route));assert.equal(response.status,200);assert.equal(await response.text(),read(path))}
assert(read('index.html').includes('data-mode="phrases"'));
assert(read('sw.js').includes('itsme-family-v26'));
assert(read('app.js').includes('addPhrase:addPersonalPhrase'));
console.log('PASS: fixed phrase positions, local persistence, picture attribution, invalid input, existing World mode, and Worker parity');
