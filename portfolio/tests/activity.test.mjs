import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {parseActivitySnapshot} from '../src/activity.ts';
const actual=JSON.parse(readFileSync('../assets/obsidian-gold/contribution-snapshot.json','utf8'));
test('canonical feed validates and retains exact date range and totals',()=>{
 const parsed=parseActivitySnapshot(actual);
 assert.equal(parsed.total,actual.total);
 assert.equal(parsed.through,actual.through);
 assert.equal(parsed.days.length,Object.keys(actual.daily_counts).length);
});
test('rejects malformed, inconsistent, or missing calendar data',()=>{
 assert.throws(()=>parseActivitySnapshot(null));
 assert.throws(()=>parseActivitySnapshot({...actual,total:actual.total+1}));
 assert.throws(()=>parseActivitySnapshot({...actual,through:'2026-99-99'}));
 const counts={...actual.daily_counts};delete counts[Object.keys(counts)[1]];
 assert.throws(()=>parseActivitySnapshot({...actual,daily_counts:counts}));
 assert.throws(()=>parseActivitySnapshot({through:'2026-12-24',total:0,daily_counts:{'2026-12-24':-1}}));
});
