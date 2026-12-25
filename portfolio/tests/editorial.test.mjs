import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {items} from '../editorial/island-items.js';
const page=readFileSync('editorial/index.html','utf8');
test('editorial root preserves entry points and confirmed social links',()=>{
 for(const id of ['home','about','experience','education','leadership','project','skills','services','contact','feature-demo','mobile-menu-btn'])assert.ok(page.includes('id="'+id+'"'),id);
 assert.match(page,/instagram\.com\/roshan_ofc_\//);
 assert.doesNotMatch(page,/https?:\/\/(?:x|twitter)\.com\//);
 assert.match(page,/ECHO by Jishnu Mondal/);
 assert.doesNotMatch(page,/id="activity"|href="#activity"|hackathon/i);
 assert.match(page,/echo-about-background\.webp/);assert.match(page,/echo-about-media\.webp/);
});
test('nine features refer only to the sole project and existing image files',()=>{
 assert.equal(items.length,9);
 for(const item of items){assert.ok(existsSync('editorial/'+item.src));assert.equal(item.link,'https://github.com/KODALIROSHAN2006/Dynamic_Island');assert.match(readFileSync('editorial/'+item.src,'utf8'),/data:image\/webp;base64,/)}
});
test('activity and hackathon sections are omitted while preserving profile links',()=>{
 assert.doesNotMatch(page,/id="activity"|href="#activity"|live-activity\.js|hackathon/i);
 assert.match(page,/github\.com\/KODALIROSHAN2006/);
});
