/* ItsMe My World — original scene layouts and local creations. No network or sensor requests. */
(function(root){'use strict';
const KEY='itsme.world.v1';
const SCENES=[
 {id:'playroom',name:'Playroom',description:'Play, imagine and tell someone what you like.',items:[['train',22,70],['ball',75,74],['teddy bear',25,28],['dinosaur',75,29],['bubbles',50,48]]},
 {id:'kitchen',name:'Kitchen',description:'Talk about food, drinks and everyday routines.',items:[['pancake',22,34],['apple',75,34],['milk',50,70],['water',23,76],['bread',76,76]]},
 {id:'outside',name:'Outside',description:'Explore the playground and the world around you.',items:[['tree',18,28],['swing',49,34],['slide',81,31],['bicycle',25,76],['ball',75,76]]}
];
const QUICK=['I','want','like','more','different','help','stop','yes','no'];
const empty=()=>({version:1,photos:[],stories:[]});
const str=(v,max)=>typeof v==='string'?v.trim().slice(0,max):'';
const photoOK=v=>typeof v==='string'&&v.length<=260000&&/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(v);
const pos=v=>typeof v==='number'&&Number.isFinite(v)&&v>=8&&v<=92;
function validate(v){
 if(!v||v.version!==1||!Array.isArray(v.photos)||!Array.isArray(v.stories)||v.photos.length>8||v.stories.length>20)throw Error('Invalid creations backup');
 const photos=v.photos.map(p=>{if(!p||!str(p.name,80)||!photoOK(p.image)||!Array.isArray(p.spots)||p.spots.length>16)throw Error('Invalid photo');return {name:str(p.name,80),image:p.image,spots:p.spots.map(s=>{if(!s||!str(s.word,100)||!pos(s.x)||!pos(s.y))throw Error('Invalid hotspot');return {word:str(s.word,100),x:s.x,y:s.y}})}});
 const stories=v.stories.map(s=>{if(!s||!str(s.name,80)||!Array.isArray(s.lines)||s.lines.length>30)throw Error('Invalid story');return {name:str(s.name,80),lines:s.lines.map(l=>{if(!Array.isArray(l)||!l.length||l.length>32||l.some(w=>!str(w,100)))throw Error('Invalid story line');return l.map(w=>str(w,100))})}});
 return {version:1,photos,stories};
}
function mount(host,api){
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
 const button=(parent,label,fn,cls='world-button')=>{const b=el('button',cls,label);b.type='button';b.onclick=fn;parent.append(b);return b};
 const field=(parent,label,type='text',value='')=>{const l=el('label','world-field',label),i=el('input');i.type=type;if(type!=='file')i.value=value;else i.accept='image/*';if(type==='text')i.maxLength=100;l.append(i);parent.append(l);return i};
 const note=(p,t)=>p.append(el('p','world-note',t));
 const title=(p,t)=>p.append(el('h2','world-title',t));
 let data=empty(),broken=false;
 try{const stored=localStorage.getItem(KEY);if(stored)data=validate(JSON.parse(stored))}catch{broken=true}
 let mode='world',room=0,photoIndex=0,storyIndex=0,listMode=false,editing=false,photoBusy=false,draft=null;
 function save(next){if(broken){api.toast('Saved creations could not be read. Export a raw backup before resetting.');return false}try{const clean=validate(next);localStorage.setItem(KEY,JSON.stringify(clean));data=clean;return true}catch{api.toast('Could not save creations. Device storage may be full.');return false}}
 function download(value,name){const a=el('a'),url=URL.createObjectURL(new Blob([value],{type:'application/json'}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
 function card(p,w,fn){const b=button(p,'',fn,'world-card');const d=api.resolve(w);api.picture(b,d);b.append(el('span','',w));b.setAttribute('aria-label',w);return b}
 function quick(p){const q=el('div','world-quick');q.setAttribute('aria-label','Always available words');for(const w of QUICK)button(q,w,()=>api.add([w]));p.append(q)}
 function heading(p,small,big,desc){const top=el('div','world-heading');top.append(el('span','world-kicker',small),el('h2','',big),el('p','',desc));p.append(top)}
 function world(p){
  const s=SCENES[room];heading(p,'EXPLORE / '+String(room+1).padStart(2,'0'),'My World',s.description);
  const tabs=el('div','world-tabs');SCENES.forEach((r,i)=>{const b=button(tabs,r.name,()=>{room=i;render()});b.setAttribute('aria-pressed',String(room===i))});button(tabs,listMode?'Scene view':'List view',()=>{listMode=!listMode;render()});p.append(tabs);
  const stage=el('div',listMode?'world-list':'world-stage scene-'+s.id);stage.setAttribute('aria-label',s.name+' interactive objects');
  for(const [w,x,y] of s.items){const b=card(stage,w,()=>api.add([w]));if(!listMode){b.style.left=x+'%';b.style.top=y+'%'}}
  p.append(stage);quick(p);note(p,'Tap an object or a word to add it to your shared message. Speak when you choose.');
 }
 async function compress(file){if(!file||file.size>15000000)throw Error('Choose an image under 15 MB');const u=URL.createObjectURL(file);try{const im=new Image();im.src=u;await im.decode();if(!im.naturalWidth||!im.naturalHeight)throw Error('Invalid photo');const c=document.createElement('canvas');const scale=Math.min(1,720/Math.max(im.naturalWidth,im.naturalHeight));c.width=Math.max(1,Math.round(im.naturalWidth*scale));c.height=Math.max(1,Math.round(im.naturalHeight*scale));const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0,c.width,c.height);for(const q of [.76,.55,.35]){const out=c.toDataURL('image/jpeg',q);if(photoOK(out))return out}throw Error('Photo too large')}finally{URL.revokeObjectURL(u)}}
 function life(p){
  heading(p,'FAMILIAR PLACES / PRIVATE ON THIS DEVICE','My Life','Use your own photographs as a communication scene.');
  const add=el('details','world-panel');add.append(el('summary','','Add a personal photo scene'));p.append(add);
  const name=field(add,'Scene name');const file=field(add,'Choose a photo','file');const create=button(add,'Create scene',async()=>{if(photoBusy||data.photos.length>=8)return api.toast('Up to eight photo scenes per device.');if(!name.value.trim()||!file.files?.[0])return api.toast('Choose a name and a photo.');photoBusy=true;create.disabled=true;try{const image=await compress(file.files[0]);if(save({...data,photos:[...data.photos,{name:name.value.trim().slice(0,80),image,spots:[]}]})){photoIndex=data.photos.length-1;editing=true;draft=null;render()}}catch(e){api.toast(e.message||'Could not open photo')}finally{photoBusy=false;create.disabled=false}});
  note(add,'Photos are resized and stored locally. Ask permission before adding pictures of other people. No photos are uploaded.');
  if(!data.photos.length){note(p,'Add a photo of a favorite toy, room or familiar activity. Then place words on the picture.');quick(p);return}
  photoIndex=Math.min(photoIndex,data.photos.length-1);const scene=data.photos[photoIndex];
  const tabs=el('div','world-tabs');data.photos.forEach((s,i)=>{const b=button(tabs,s.name,()=>{photoIndex=i;editing=false;draft=null;render()});b.setAttribute('aria-pressed',String(i===photoIndex))});p.append(tabs);
  const controls=el('div','world-tabs');button(controls,editing?'Finish placing words':'Place / edit words',()=>{editing=!editing;draft=null;render()});button(controls,'Delete scene',()=>{if(confirm('Delete this photo scene and its hotspots?')&&save({...data,photos:data.photos.filter((_,i)=>i!==photoIndex)})){photoIndex=0;editing=false;draft=null;render()}});p.append(controls);
  const wrap=el('div','life-photo');const im=el('img');im.src=scene.image;im.alt=scene.name;wrap.append(im);
  for(const [i,s] of scene.spots.entries()){const b=button(wrap,s.word,()=>{if(editing){draft={...s,index:i};render()}else api.add([s.word])},'life-hotspot');b.style.left=s.x+'%';b.style.top=s.y+'%'}
  p.append(wrap);
  const list=el('div','world-list');for(const s of scene.spots)card(list,s.word,()=>api.add([s.word]));p.append(list);
  if(editing){const form=el('div','world-panel');form.append(el('h3','','Place a word'));const w=field(form,'Word or phrase','text',draft?.word||'');const x=field(form,'Horizontal position (8–92%)','number',String(draft?.x??50)),y=field(form,'Vertical position (8–92%)','number',String(draft?.y??50));for(const f of [x,y]){f.min='8';f.max='92';f.step='1'}
   im.onclick=e=>{const r=im.getBoundingClientRect();if(r.width&&r.height){x.value=String(Math.round(Math.max(8,Math.min(92,(e.clientX-r.left)/r.width*100))));y.value=String(Math.round(Math.max(8,Math.min(92,(e.clientY-r.top)/r.height*100))))}};
   note(form,'Tap the picture to position a word, or enter the percentages. Select an existing hotspot to edit it.');
   button(form,draft?'Update word':'Add hotspot',()=>{const word=w.value.trim(),xx=Number(x.value),yy=Number(y.value);if(!word||!pos(xx)||!pos(yy))return api.toast('Enter a word and valid position.');const spots=[...scene.spots];if(draft)spots[draft.index]={word,x:xx,y:yy};else{if(spots.length>=16)return api.toast('Up to 16 hotspots per scene.');spots.push({word,x:xx,y:yy})}const photos=[...data.photos];photos[photoIndex]={...scene,spots};if(save({...data,photos})){draft=null;render()}});
   if(draft){button(form,'Remove selected hotspot',()=>{const photos=[...data.photos];photos[photoIndex]={...scene,spots:scene.spots.filter((_,i)=>i!==draft.index)};if(save({...data,photos})){draft=null;render()}});button(form,'New hotspot',()=>{draft=null;render()})}p.append(form)
  }
  quick(p);
 }
 function stories(p){
  heading(p,'CREATE / EXPRESS / SHARE BY CHOICE','My Stories','Build a story using your own words, pictures and voice.');
  const form=el('div','world-panel');const name=field(form,'New story title');button(form,'Create story',()=>{if(!name.value.trim())return api.toast('Enter a story title.');if(data.stories.length>=20)return api.toast('Up to 20 stories on this device.');if(save({...data,stories:[...data.stories,{name:name.value.trim().slice(0,80),lines:[]}]})){storyIndex=data.stories.length-1;render()}});p.append(form);
  if(!data.stories.length){note(p,'Create your first story. Build a message in any mode and add it as a line.');quick(p);return}
  storyIndex=Math.min(storyIndex,data.stories.length-1);const story=data.stories[storyIndex];
  const tabs=el('div','world-tabs');data.stories.forEach((s,i)=>{const b=button(tabs,s.name,()=>{storyIndex=i;render()});b.setAttribute('aria-pressed',String(i===storyIndex))});p.append(tabs);
  const stage=el('div','world-story');stage.append(el('h3','',story.name));story.lines.forEach((line,i)=>{const row=el('div','world-line');const words=el('div','world-list');for(const w of line)card(words,w,()=>api.add([w]));row.append(words);const controls=el('div','world-tabs');button(controls,'Add line to message',()=>api.add(line));button(controls,'Speak line',()=>api.speak(line.join(' ')));if(i>0)button(controls,'Move up',()=>{const lines=[...story.lines];[lines[i-1],lines[i]]=[lines[i],lines[i-1]];updateStory(lines)});button(controls,'Remove line',()=>updateStory(story.lines.filter((_,j)=>i!==j)));row.append(controls);stage.append(row)});p.append(stage);
  function updateStory(lines){const stories=[...data.stories];stories[storyIndex]={...story,lines};if(save({...data,stories}))render()}
  const tools=el('div','world-panel');button(tools,'Save current message as a story line',()=>{const words=api.message().map(w=>str(w,100)).filter(Boolean);if(!words.length)return api.toast('Build a message first.');if(words.length>32||story.lines.length>=30)return api.toast('Up to 32 words per line and 30 lines per story.');updateStory([...story.lines,words])});
  const custom=field(tools,'Or type a story line');button(tools,'Add typed line',()=>{const word=custom.value.trim();if(!word||story.lines.length>=30)return api.toast('Enter a line; maximum 30 lines.');updateStory([...story.lines,[word]])});
  button(tools,'Speak whole story',()=>{if(story.lines.length)api.speak(story.lines.map(l=>l.join(' ')).join('. '))});button(tools,'Delete story',()=>{if(confirm('Delete this story?')&&save({...data,stories:data.stories.filter((_,i)=>i!==storyIndex)})){storyIndex=0;render()}});p.append(tools);quick(p);
 }
 function backup(p){const box=el('details','world-panel');box.append(el('summary','','My creations · backup and privacy'));note(box,'Photo scenes and stories are saved only in this browser. They have a separate backup from Classic Board settings. Clearing site storage can remove them.');
 button(box,'Download creations backup',()=>{try{download(broken?localStorage.getItem(KEY)||'':JSON.stringify(data,null,2),'itsme-creations.json')}catch{api.toast('Could not export creations')}});
 const f=field(box,'Restore creations backup','file');f.accept='.json,application/json';f.onchange=async()=>{try{if(!f.files?.[0]||f.files[0].size>3000000)throw Error();const next=validate(JSON.parse(await f.files[0].text()));if(!confirm('Replace photo scenes and stories with this backup?'))return;const prior=broken;broken=false;if(save(next)){photoIndex=storyIndex=0;editing=false;draft=null;render()}else broken=prior}catch{api.toast('Invalid creations backup')}};
 button(box,'Delete all photo scenes and stories',()=>{if(!confirm('Delete all My Life photos and My Stories data? Classic Board is unchanged.'))return;try{localStorage.removeItem(KEY);data=empty();broken=false;photoIndex=storyIndex=0;editing=false;draft=null;render()}catch{api.toast('Could not delete local creations')}});p.append(box)}

 // My Phrases is an independent, fixed-position, local-only collection.
 const PHRASE_KEY='itsme.phrases.v1', PAGE=6, SLOT_COUNT=24;
 const starters=[
  ['No, thank you.','no'],['Please stop.','stop'],['I need more time.','wait'],
  ['I want to tell you something.','talk'],['Let’s do that again.','again'],['I need help.','help'],
  ['I need a little space.','space'],['Stay with me.','together'],['Something feels different.','different'],
  ['I changed my mind.','change'],['I want to share something.','share'],['That is not what I meant.','no']
 ];
 const freshPhrases=()=>({version:1,slots:Array.from({length:SLOT_COUNT},(_,i)=>starters[i]?{text:starters[i][0],cue:starters[i][1],photo:'',attribution:null}:null)});
 function validatePhrases(value){
  if(!value||value.version!==1||!Array.isArray(value.slots)||value.slots.length!==SLOT_COUNT)throw Error('Invalid phrase backup');
  return {version:1,slots:value.slots.map(s=>{
   if(s===null)return null;
   if(!s||typeof s.text!=='string'||!s.text.trim()||s.text.length>100||typeof s.cue!=='string'||s.cue.length>100)throw Error('Invalid phrase');
   const photo=s.photo||'';
   if(photo&&!api.safePhoto(photo))throw Error('Invalid phrase picture');
   const attribution=photo?api.sourceForBackup(s.attribution):null;
   if(photo&&!attribution)throw Error('Invalid picture attribution');
   return {text:s.text.trim(),cue:s.cue.trim(),photo,attribution};
  })};
 }
 let phraseData=freshPhrases(),phraseBroken=false,phrasePage=0;
 try{const raw=localStorage.getItem(PHRASE_KEY);if(raw)phraseData=validatePhrases(JSON.parse(raw))}catch{phraseBroken=true}
 function savePhrases(next){
  try{const clean=validatePhrases(next);localStorage.setItem(PHRASE_KEY,JSON.stringify(clean));phraseData=clean;phraseBroken=false;return true}
  catch{api.toast('Could not save phrases. Existing phrases were not changed. Check device storage or picture size.');return false}
 }
 function myPhrases(p){
  heading(p,'MY OWN EXPRESSIONS','My Phrases','Use familiar expressions exactly as you want to say them.');
  if(!phraseBroken){
   const pages=el('div','world-tabs');
   for(let i=0;i<SLOT_COUNT/PAGE;i++){const b=button(pages,'Page '+(i+1),()=>{phrasePage=i;render()});b.setAttribute('aria-pressed',String(phrasePage===i))}
   p.append(pages);
   const grid=el('div','world-list phrase-grid');grid.setAttribute('aria-label','Fixed personal phrase positions');
   for(let i=phrasePage*PAGE;i<(phrasePage+1)*PAGE;i++){
    const s=phraseData.slots[i];
    if(!s){const b=button(grid,'—',()=>{},'world-card phrase-empty');b.setAttribute('aria-label','Empty phrase '+(i+1));b.disabled=true;continue}
    const b=button(grid,'',()=>api.addPhrase(s),'world-card');
    const d=api.resolve(s.cue||s.text);api.picture(b,{...d,word:s.text,photo:s.photo||''});
    b.append(el('span','',s.text));b.setAttribute('aria-label',s.text);
   }
   p.append(grid);quick(p);note(p,'Choose a phrase to add it to your message. Tap Speak when ready. Your words stay in their chosen places.');
   const edit=el('details','world-panel');edit.append(el('summary','','Personalize this page'));p.append(edit);
   note(edit,'Change a slot only when you choose. Empty slots stay empty; nothing automatically moves.');
   for(let i=phrasePage*PAGE;i<(phrasePage+1)*PAGE;i++){
    const s=phraseData.slots[i];button(edit,(i+1)+'. '+(s?s.text:'Add a phrase'),()=>api.editPhrase(s,(next)=>{
     const slots=phraseData.slots.slice();slots[i]=next;
     if(savePhrases({version:1,slots})){render();return true}return false;
    }));
   }
  }else note(p,'Saved phrases could not be read. Export a raw backup or restore a valid backup. The Classic Board remains available.');
  const backup=el('details','world-panel');backup.append(el('summary','','Phrase backup and privacy'));p.append(backup);
  note(backup,'Phrases and selected pictures are saved on this device. This is a separate backup from Classic Board and My Life.');
  button(backup,'Download phrase backup',()=>{try{download(phraseBroken?localStorage.getItem(PHRASE_KEY)||'':JSON.stringify(phraseData,null,2),'itsme-phrases.json')}catch{api.toast('Could not export phrases')}});
  const f=field(backup,'Restore phrase backup','file');f.accept='.json,application/json';f.onchange=async()=>{try{if(!f.files?.[0]||f.files[0].size>8000000)throw Error();const next=validatePhrases(JSON.parse(await f.files[0].text()));if(confirm('Replace all personal phrase slots with this backup?')&&savePhrases(next)){phrasePage=0;render()}}catch{api.toast('Invalid phrase backup')}};
 }
 function render(){host.replaceChildren();if(mode==='phrases'){myPhrases(host);return}if(broken){note(host,'Saved creations could not be read. Export the raw backup or reset below.');backup(host);quick(host);return}if(mode==='world')world(host);else if(mode==='life')life(host);else stories(host);backup(host)}
 return {show(next){mode=next;editing=false;draft=null;render()},refresh:render};
}
root.ItsMeWorld=Object.freeze({mount,validate,empty,scenes:SCENES});
})(globalThis);