import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const app=fs.readFileSync(new URL('../public/app.js',import.meta.url),'utf8');
const visual=fs.readFileSync(new URL('../public/visual-library.js',import.meta.url),'utf8');
class El {
 constructor(tag,text){this.tag=tag;this.text=text;this.children=[];this.style={}}
 append(...items){this.children.push(...items)}
 prepend(...items){this.children.unshift(...items)}
 replaceChildren(...items){this.children=items}
 setAttribute(){}
}
const env=vm.createContext({el:(tag,cls,text)=>new El(tag,text),action:(root,label,fn)=>{const b=new El('button',label);b.click=fn;root.append(b);return b}});
vm.runInContext(app.slice(app.indexOf('const familyArtwork='),app.indexOf('function adaptivePictureEditor(word)')),env);
const fn=vm.runInContext('({familyPicturePicker,familyMatches,familyArtSource,familyArtwork})',env);
const root=new El('root');let picked=null;
fn.familyPicturePicker(root,()=>'  Choo   Choo ',(...args)=>{picked=args});
const panel=root.children[0], [, ,suggest,browse,status,results]=panel.children;
assert.equal(picked,null);
assert.equal(results.children.length,0);
suggest.click();
assert.equal(results.children.length,1);
assert.equal(results.children[0].text,'Train');
assert.equal(picked,null);
results.children[0].click();
assert.equal(picked[1].provider,'local-import');
assert.equal(picked[1].license,'CC BY 4.0');
assert.equal(vm.runInNewContext(visual.slice(visual.indexOf('const licenses='),visual.indexOf('function importSource'))+visual.match(/function importSource[^\n]+/)[0]+';importSource(data)',{data:picked[1],URL}).license,'CC BY 4.0');
assert.match(status.textContent,/preview/);
assert.equal(fn.familyMatches('No known phrase').length,0);
browse.click();
assert.equal(results.children.length,8);
for(const b of results.children){
 b.click();
 assert.equal(Buffer.from(picked[0].split(',')[1],'base64').subarray(1,4).toString(),'PNG');
 assert.equal(b.style.minHeight,'52px');
}
console.log('PASS: deliberate suggestions, no automatic preview, eight original offline PNGs, large targets and prior-format attribution');
