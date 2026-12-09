import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const read = p => fs.readFileSync(new URL('../'+p, import.meta.url), 'utf8');
const app=read('public/app.js'), html=read('public/index.html'), sw=read('public/sw.js');
for (const p of ['public/app.js','public/sw.js','worker.mjs']) execFileSync(process.execPath,['--check',new URL('../'+p,import.meta.url).pathname],{stdio:'inherit'});
const start=app.indexOf('const advanced=')+15, end=app.indexOf(';for(const b of advanced)',start);
assert(start>=15 && end>start);
const boards=JSON.parse(app.slice(start,end));
assert.equal(boards.length,33);
assert.equal(boards.reduce((n,b)=>n+b.rows.length,0),1322);
assert.equal(new Set(boards.map(b=>b.id)).size,33);
assert(app.includes('itsme.preferences.v1'));
for(const id of ['theme','voiceStudio','addWord','topics','findWords','agentOpen','quickSafety','attention','shareApp']) assert(html.includes('id="'+id+'"'));
for(const fn of ['suggestSymbol','drawingEditor','voiceStudio','applyTheme','wordFinder','agentGate','agentHub','agentIntent']) assert(app.includes('function '+fn+'('));
const manifest=JSON.parse(read('public/manifest.webmanifest'));
assert.equal(manifest.display,'standalone');
assert(sw.includes('/app.js?v=21') && html.includes('/app.js?v=21'));
for(const icon of manifest.icons){const p=fs.readFileSync(new URL('../public'+icon.src,import.meta.url)); assert.equal(p.subarray(1,4).toString(),'PNG');}
console.log('PASS: syntax, vocabulary, PWA manifest, icon and interface source checks.');

execFileSync(process.execPath,['--check',new URL('../public/research.js',import.meta.url).pathname],{stdio:'inherit'});
const research=read('public/research.js');assert(!research.includes('fetch('));assert(!research.includes('localStorage'));assert(read('public/research/index.html').includes('No participant enrollment'));console.log('PASS: synthetic research isolation source checks');
