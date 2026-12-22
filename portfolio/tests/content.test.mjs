import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const app=readFileSync('src/main.tsx','utf8');
const html=readFileSync('index.html','utf8');
const css=readFileSync('src/styles.css','utf8');
test('single featured product with truthful release caveat',()=>{
 assert.equal((app.match(/className="project-card"/g)||[]).length,1);
 assert.match(app,/unsigned test build/);
 assert.match(app,/fd1bffb6990c8391d30c2dbf3904c81d5073c1db/);
});
test('navigation targets and accessibility features',()=>{
 for(const key of ['about','project','expertise','journey','leadership','contact']) assert.match(app,new RegExp('id="'+key+'"'));
 assert.match(app,/Skip to content/);assert.match(app,/aria-label=/);assert.match(css,/focus-visible/);assert.match(css,/prefers-reduced-motion/);
});
test('public metadata and build base',()=>{
 assert.match(html,/rel="canonical"/);assert.match(html,/og:image/);assert.match(html,/twitter:card/);
 assert.match(readFileSync('vite.config.ts','utf8'),/\/KODALIROSHAN2006\//);
 for(const file of ['public/avatar.jpg','public/social-preview.png']) assert.ok(existsSync(file));
});
