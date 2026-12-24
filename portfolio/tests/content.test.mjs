import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const app=readFileSync('src/main.tsx','utf8');
const html=readFileSync('index.html','utf8');
const css=readFileSync('src/styles.css','utf8');
const scene=readFileSync('src/Scene.tsx','utf8');
test('single featured project with authentic pinned application and nine demo states',()=>{
 assert.equal((app.match(/<Demo motion=/g)||[]).length,1);
 assert.match(app,/unsigned test build/);
 assert.match(app,/fd1bffb6990c8391d30c2dbf3904c81d5073c1db/);
 for(const state of ['Music','Bluetooth','Timer','Charging','Volume','Brightness','Weather','Privacy','AI Assistant'])assert.match(app,new RegExp("'+".replace('+','')+state+"'"));
});
test('navigation targets, keyboard accessibility, responsive layout and reduced motion',()=>{
 for(const key of ['about','project','skills','journey','experience','contact'])assert.match(app,new RegExp('id="'+key+'"'));
 assert.match(app,/Skip to content/);assert.match(app,/Developer terminal command/);assert.match(css,/focus-visible/);assert.match(css,/prefers-reduced-motion/);assert.match(css,/max-width:760px/);
});
test('terminal dispatches only predefined commands without arbitrary code',()=>{
 assert.match(app,/const commands=\['help'/);
 assert.match(app,/cmd==='clear'/);assert.match(app,/ArrowUp/);assert.match(app,/Unknown command/);
 assert.doesNotMatch(app,/\beval\(|new Function\(|child_process/);
});
test('3D scenes contain actual geometry and fallback implementation',()=>{
 assert.match(scene,/WebGLRenderer/);assert.match(scene,/TorusGeometry/);assert.match(scene,/PerspectiveCamera/);assert.match(scene,/Raycaster/);assert.match(scene,/setPointerCapture/);assert.match(scene,/city-fallback/);
});
test('activity snapshot uses the shared public calendar, not a frozen count',()=>{
 const raw=JSON.parse(readFileSync('../assets/obsidian-gold/contribution-snapshot.json','utf8'));
 const counts=Object.values(raw.daily_counts);
 assert.equal(counts.reduce((s,d)=>s+d,0),raw.total);
 assert.equal(Object.keys(raw.daily_counts).sort().at(-1),raw.through);
 assert.match(app,/parseActivitySnapshot/);
 assert.match(app,/fetch\(activityFeed/);
 assert.match(app,/5\*60\*1000/);
 assert.match(app,/Showing the last verified snapshot/);
});
test('technology symbols cover all declared technologies',()=>{
 const icons=JSON.parse(readFileSync('src/icons.ts','utf8').slice(readFileSync('src/icons.ts','utf8').indexOf('=')+1).trim().replace(/;$/,''));
 // TypeScript source contains literal ordered tuples.
 const source=readFileSync('src/skills.ts','utf8');for(const match of source.matchAll(/\['[^']+','[^']+','(?:Demonstrated|Learning)','([^']+)'/g))assert.ok(icons[match[1]],match[1]);
});
test('public metadata and build base',()=>{
 assert.match(html,/rel="canonical"/);assert.match(html,/og:image/);assert.match(html,/twitter:card/);
 assert.match(readFileSync('vite.config.ts','utf8'),/\/KODALIROSHAN2006\//);
 for(const file of ['public/avatar.jpg','public/social-preview.png']) assert.ok(existsSync(file));
});
