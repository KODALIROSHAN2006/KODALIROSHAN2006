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
 assert.match(page,/about-moon-background\.webp/);assert.match(page,/about-veni-gold\.svg/);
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
 assert.match(page,/View Projects/);assert.doesNotMatch(page,/id="flex-carousel-container"/);
 assert.match(page,/id="works-wheel-container"/);assert.match(page,/id="works-wheel-prev-btn"/);
 assert.equal((page.match(/class="accordion-item/g)||[]).length,2);assert.doesNotMatch(page,/id="service-2"|class="tool-tile"|Python Desktop/i);assert.match(page,/id="service-0"/);assert.match(page,/id="service-1"/);
});

test('project case study, authentic evidence, leadership and mobile experience',()=>{assert.doesNotMatch(page,/id="architecture-detail"|data-architecture="|How it comes together/i);assert.match(page,/id="feature-demo"/);assert.match(page,/Unsigned test build/i);assert.match(page,/leadership-highlights/);assert.match(page,/id="mobile-experience-rail"/);assert.match(page,/roshan-approved-silhouette.webp/);});

test('shared nine-feature simulator, single project numbering and independently closable toolkit',async()=>{
 const {featureNames,originalAsset,captureRevision}=await import('../editorial/island-simulator.js');
 assert.deepEqual(featureNames,items.map(item=>item.title));
 assert.match(page,/POPUP SHOWCASE/);assert.doesNotMatch(page,/02 \/ INTERACTIVE|03 \/ BEHIND/);
 assert.match(page,/id="feature-simulator"/);assert.match(page,/id="modal-feature-simulator"/);
 assert.match(page,/!item.classList.contains\('active'\)/);
 assert.match(page,/toggleService\(0,false\);toggleService\(1,false\)/);
 const demo=readFileSync('editorial/feature-demo.js','utf8');
 const wheel=readFileSync('editorial/works-wheel.js','utf8');
 const simulator=readFileSync('editorial/island-simulator.js','utf8');
 assert.match(demo,/mountIslandDemo\(host,item\)/);
 assert.match(page,/id="works-wheel-open-btn"/);assert.match(wheel,/dragDelta>6&&!stageEl.hasPointerCapture/);assert.match(wheel,/mountIslandDemo\(demo,items\[index\],\{compact:true\}\)/);
 assert.doesNotMatch(simulator,/getUserMedia|navigator\.bluetooth|fetch\(/);
 for(const title of featureNames)assert.ok(existsSync("editorial/"+originalAsset(title)),title);
 assert.match(originalAsset('Music'),/music\.webp$/);assert.match(originalAsset('Timer'),/timer\.webp$/);assert.match(originalAsset('Privacy'),/privacy\.webp$/);assert.doesNotMatch(simulator,/type='range'|getUserMedia/);assert.match(simulator,/music-falling-stars\.gif/);
});

test('desktop preview removed and popup showcase labels kept clean',()=>{assert.doesNotMatch(page,/readme-laptop-crop|DESKTOP PREVIEW|03-featured-project\.svg/);assert.match(page,/POPUP SHOWCASE/);assert.match(page,/aria-label="View Popup"/);});

test("hero uses a locally hosted Barlow Condensed Medium display font and one project action",()=>{assert.match(page,/barlow-condensed-medium\.ttf/);assert.match(page,/class="hero-spacer/);assert.match(page,/<span class="hero-portfolio-word">ROSHAN<\/span>/);assert.doesNotMatch(page,/<div class="hero-identity/);assert.doesNotMatch(page,/CURRENT FOCUS/);assert.ok(existsSync("editorial/assets/fonts/barlow-condensed-medium.ttf"));});

 test("approved gold artwork replaces expanding About Me media and approved moon background",()=>{assert.match(page,/id="sem-media-img"\s+src="assets\/about-veni-gold\.svg"/);assert.match(page,/src="assets\/about-moon-background\.webp"/);assert.match(page,/#sem-bg-img img\{filter:grayscale\(1\)\}#sem-media-img\{filter:none\}/);assert.ok(existsSync("editorial/assets/about-veni-gold.svg"));});

 test('mobile page scroll drives the original horizontal journey and 3D drum',()=>{
  assert.match(page,/phone-scroll-sequence/);
  assert.match(page,/phone-wheel-sequence/);
  assert.match(page,/Scroll down to move from foundations to education and leadership/);
  assert.match(page,/phonePhaseStart/);
  assert.match(page,/phoneWheelBudget/);
  assert.match(page,/pageScroll: mobileWheel/);
  const wheel=readFileSync('editorial/works-wheel.js','utf8');
  assert.match(wheel,/SCROLL UP OR DOWN TO CYCLE/);
  assert.doesNotMatch(wheel,/SWIPE LEFT OR RIGHT TO CYCLE/);
  assert.match(wheel,/if\(pageScroll\)return;/);
  assert.match(page,/venom-label/);
  assert.match(page,/u.uniform1f\(_\.uLabelAmt, 0\)/);
 });

 test('Venom startup polls parallel compilation and wheels pause outside the viewport',()=>{
  assert.match(page,/KHR_parallel_shader_compile/);
  assert.match(page,/async function Cd\(/);
  assert.match(page,/COMPLETION_STATUS_KHR/);
  assert.match(page,/async function afterIntro\(/);
  const wheel=readFileSync('editorial/works-wheel.js','utf8');
  assert.match(wheel,/syncWheelVisibility/);
  assert.match(wheel,/if\(Math.abs\(target-turn\)>\.0005\)wakeWheel\(\)/);
 });
