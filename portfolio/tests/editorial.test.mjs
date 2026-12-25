import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {items} from '../editorial/island-items.js';
const page=readFileSync('editorial/index.html','utf8');
test('editorial root preserves entry points and confirmed social links',()=>{
 for(const id of ['home','about','experience','education','leadership','project','skills','services','contact','feature-demo','mobile-menu-btn'])assert.ok(page.includes('id="'+id+'"'),id);
 assert.match(page,/instagram\.com\/roshan_ofc_\//);
 assert.doesNotMatch(page,/https?:\/\/(?:x|twitter)\.com\//);
 assert.doesNotMatch(page,/Adapted from/);assert.match(readFileSync("editorial/SOURCE-NOTICE.txt","utf8"),/Jishnu Mondal/);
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

test('header and footer link order, project CTA, streamlined showcase and two-domain toolkit',()=>{
 const header=page.slice(page.indexOf('<!-- Right Social'),page.indexOf('<!-- Mobile Hamburger'));
 for(const x of ['LinkedIn','GitHub','Instagram'])assert.ok(header.includes('title="'+x+'"'));
 assert.ok(header.indexOf('title="LinkedIn"')<header.indexOf('title="GitHub"')&&header.indexOf('title="GitHub"')<header.indexOf('title="Instagram"'));
 const footer=page.slice(page.indexOf('<!-- Action Button Pills -->'),page.indexOf('<!-- Bottom Credits Bar -->'));
 assert.ok(footer.indexOf('LINKEDIN')<footer.indexOf('GITHUB')&&footer.indexOf('GITHUB')<footer.indexOf('INSTAGRAM')&&footer.indexOf('INSTAGRAM')<footer.indexOf('CONTACT ME'));
 assert.match(page,/Explore My Project/);assert.doesNotMatch(page,/id="flex-carousel-container"/);
 assert.match(page,/id="works-wheel-container"/);assert.match(page,/id="works-wheel-prev-btn"/);
 assert.equal((page.match(/class="accordion-item/g)||[]).length,2);assert.doesNotMatch(page,/id="service-2"|class="tool-tile"|Python Desktop/i);assert.match(page,/id="service-0"/);assert.match(page,/id="service-1"/);
});

test('project case study, authentic evidence, leadership and mobile experience',()=>{assert.match(page,/id="architecture-detail"/);assert.equal((page.match(/data-architecture="/g)||[]).length,3);assert.match(page,/Unsigned test build/i);assert.match(page,/51143475340/);assert.match(page,/leadership-highlights/);assert.match(page,/id="mobile-experience-rail"/);assert.match(page,/roshan-approved-silhouette.webp/);});
