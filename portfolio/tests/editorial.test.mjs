import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {items} from '../editorial/island-items.js';
const page=readFileSync('editorial/index.html','utf8');
test('editorial root preserves entry points and confirmed social links',()=>{
 for(const id of ['home','about','experience','project','activity','contact','feature-demo','mobile-menu-btn'])assert.ok(page.includes('id="'+id+'"'),id);
 assert.match(page,/instagram\.com\/roshan_ofc_\//);
 assert.doesNotMatch(page,/https?:\/\/(?:x|twitter)\.com\//);
 assert.match(page,/ECHO by Jishnu Mondal/);
 assert.match(page,/studio\.html#project/);
});
test('nine features refer only to the sole project and existing image files',()=>{
 assert.equal(items.length,9);
 for(const item of items){assert.ok(existsSync('editorial/'+item.src));assert.equal(item.link,'https://github.com/KODALIROSHAN2006/Dynamic_Island');assert.match(readFileSync('editorial/'+item.src,'utf8'),/data:image\/webp;base64,/)}
});
test('editorial activity uses canonical dated data and periodic refresh',()=>{
 const source=readFileSync('editorial/live-activity.js','utf8');
 assert.match(source,/assets\/obsidian-gold\/contribution-snapshot\.json/);
 assert.match(source,/setInterval\(refresh,300000\)/);
 const snap=JSON.parse(readFileSync('editorial/assets/contribution-snapshot.json','utf8'));
 assert.equal(Object.values(snap.daily_counts).reduce((a,b)=>a+b,0),snap.total);
});
