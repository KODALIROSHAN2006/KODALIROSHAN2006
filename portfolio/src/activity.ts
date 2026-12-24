import type {Day} from './Scene';

export const activityFeed='https://raw.githubusercontent.com/KODALIROSHAN2006/KODALIROSHAN2006/main/assets/obsidian-gold/contribution-snapshot.json';
export type ActivitySnapshot={days:Day[];through:string;total:number};

/** Validate the public snapshot before it can drive the city. */
export function parseActivitySnapshot(input:unknown):ActivitySnapshot{
 if(!input||typeof input!=='object')throw new Error('Invalid contribution snapshot');
 const raw=input as Record<string,unknown>;
 const through=raw.through;
 if(typeof through!=='string'||!validDate(through)||!raw.daily_counts||typeof raw.daily_counts!=='object'||Array.isArray(raw.daily_counts))throw new Error('Invalid contribution dates');
 const entries=Object.entries(raw.daily_counts as Record<string,unknown>).sort(([a],[b])=>a.localeCompare(b));
 if(entries.length<1||entries.length>400)throw new Error('Invalid contribution window');
 const days=entries.map(([date,count])=>{
  if(!validDate(date)||typeof count!=='number'||!Number.isSafeInteger(count)||count<0)throw new Error('Invalid daily contribution');
  return {date,count};
 });
 if(days.at(-1)?.date!==through||days.some((d,i)=>i>0&&Date.parse(d.date)-Date.parse(days[i-1].date)!==86400000))throw new Error('Inconsistent contribution dates');
 const total=days.reduce((sum,d)=>sum+d.count,0);
 if(!Number.isSafeInteger(total)||raw.total!==total)throw new Error('Inconsistent contribution total');
 return {days,through,total};
}
function validDate(value:string):boolean{
 if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
 const parsed=new Date(value+'T00:00:00Z');
 return Number.isFinite(parsed.getTime())&&parsed.toISOString().slice(0,10)===value;
}
