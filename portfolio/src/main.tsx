import {StrictMode,useEffect,useState,useRef,useCallback,lazy,Suspense} from 'react';
import {createRoot} from 'react-dom/client';
import type {Day} from './Scene';
import {skills,categories} from './skills';
import {icons} from './icons';
import snapshotData from '../../assets/obsidian-gold/contribution-snapshot.json';
import {activityFeed,parseActivitySnapshot} from './activity';
import './styles.css';
const Scene=lazy(()=>import('./Scene'));
const github='https://github.com/KODALIROSHAN2006';
const project=github+'/Dynamic_Island';
const release=project+'/releases/tag/v1.0';
const linkedin='https://www.linkedin.com/in/kodali-roshan-b3066640a/';
const email='kodaliroshan06@gmail.com';
const caseStudy=github+'/KODALIROSHAN2006/blob/main/docs/case-studies/dynamic-island.md';
const avatar=import.meta.env.BASE_URL+'avatar.jpg';
const asset='https://raw.githubusercontent.com/KODALIROSHAN2006/Dynamic_Island/fd1bffb6990c8391d30c2dbf3904c81d5073c1db/docs/';
const nav=[['Home','top','⌂'],['About','about','◇'],['Project','project','◈'],['Skills','skills','⌘'],['Journey','journey','↗'],['Experience','experience','◉'],['Activity','activity','▦'],['Contact','contact','✉']] as const;
const demo=[
 ['Music','music-falling-stars.gif','preview-now-playing.png','🎵','#f472b6','Playback, album artwork and lyrics when available.'],
 ['Bluetooth','Headset.png','preview-headset-connected.png','◉','#22d3ee','Device connection and battery status.'],
 ['Timer','Timer-Current.gif','preview-timer-setup.png','◷','#fbbf24','Timer and Pomodoro countdown.'],
 ['Charging','Charging-Current.png','preview-charging.png','ϟ','#34d399','Charging status at a glance.'],
 ['Volume','Volume.png','preview-volume.png','◖','#a78bfa','Audio endpoint control.'],
 ['Brightness','Brightness.png','preview-brightness.png','☼','#fb923c','Display brightness control.'],
 ['Weather','Weather.png','preview-weather.png','☁','#60a5fa','Location-based weather information.'],
 ['Privacy','privacy.gif','preview-settings.png','◉','#fb7185','Microphone and camera activity indicators.'],
 ['AI Assistant','AiSearch.png','preview-ai-assistant.png','✦','#c084fc','Optional AI provider integration.']
] as const;
const demoModules=import.meta.glob<{default:{motion:string;still:string}}>('./demoMedia/*.ts');
const roadmap=[
 ['Python engineering','Demonstrated','#60a5fa','Build desktop tools, interactive interfaces, tests and Git workflows.'],
 ['Data analysis','Current focus','#22d3ee','Explore data quality, preprocessing and meaningful visualizations.'],
 ['Machine learning','Current focus','#a78bfa','Learn baseline models, transparent evaluation and reproducible experiments.'],
 ['Deep learning','Exploring','#fb923c','Study neural architectures and PyTorch fundamentals.'],
 ['Natural language processing','Exploring','#f472b6','Explore language understanding and practical NLP.'],
 ['Generative AI','Exploring','#d946ef','Integrate optional AI services and learn effective language-model workflows.'],
 ['MLOps','Next','#34d399','Learn deployment, experiment tracking and model monitoring.']
] as const;
const experiences=[
 ['NOV 2026 — PRESENT','Road Safety Chairperson','CII Young Indians (Yi) YUVA','Leadership and road-safety collaboration.','#fbbf24'],
 ['SEP 2026 — PRESENT','Core Team Member','The Coding Club','Helped organize six events.','#3b82f6'],
 ['JAN — AUG 2026','Former Coordinator','ISTE','Contributed to four events.','#8b5cf6'],
 ['2026','Sensor(a) 2.0 participant','VIT Vellore','graVITas 2026 hackathon.','#fb923c']
] as const;
const commands=['help','whoami','about','skills','project','education','experience','contact','github','linkedin','clear','theme'] as const;
function art(kind:'hero'|'workstation'|'brain'|'earth'|'journey'|'city',extra:{days?:Day[];onDay?:(day:Day)=>void;reset?:number}={}){return <Suspense fallback={<div className={'scene scene-'+kind+' loading-scene'} aria-hidden="true"/>}><Scene kind={kind} {...extra}/></Suspense>}
function Terminal({toggleTheme}:{toggleTheme:()=>void}){
 const [rows,setRows]=useState<{cmd:string;out:string;link?:string}[]>([{cmd:'',out:'Welcome to Roshan’s developer terminal. Type help to explore.'}]);const [value,setValue]=useState('');const [history,setHistory]=useState<string[]>([]);const [index,setIndex]=useState(0);const log=useRef<HTMLDivElement>(null);const inp=useRef<HTMLInputElement>(null);
 useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight},[rows]);
 const execute=(raw:string)=>{const cmd=raw.trim().toLowerCase();if(!cmd)return;const next=[...history,cmd];setHistory(next);setIndex(next.length);setValue('');
 if(cmd==='clear'){setRows([]);return}
 const answers:Record<string,string>={help:commands.join('  ·  '),whoami:'Kodali Roshan — AI/ML engineering student and Python developer.',about:'I build practical applications and interactive digital experiences.',skills:'Python · Qt/PySide6 · TypeScript · JavaScript · HTML/CSS · Three.js · Git',project:'Dynamic Island for Windows — a compact desktop companion. '+project,education:'B.Tech CSE (AI & ML), Mohan Babu University.',experience:'CII Yi YUVA · The Coding Club · ISTE · Sensor(a) 2.0, VIT Vellore.',contact:email,github,linkedin,theme:'Theme switched.'};
 if(cmd==='theme')toggleTheme();const link=cmd==='github'?github:cmd==='linkedin'?linkedin:cmd==='project'?project:cmd==='contact'?'mailto:'+email:undefined;setRows(r=>[...r,{cmd,out:answers[cmd]??'Unknown command. Type help for available commands.',link}]);inp.current?.focus()};
 return <div className="terminal"><div className="terminal-bar"><i/><i/><i/><span>roshan@portfolio — interactive shell</span><button onClick={()=>execute('clear')}>Clear</button></div><div className="terminal-log" ref={log} role="log" aria-live="polite" aria-label="Command results">{rows.map((r,i)=><div key={i}>{r.cmd&&<p className="prompt">❯ {r.cmd}</p>}<p>{r.out}{r.link&&<> <a href={r.link} className="terminal-link">Open ↗</a></>}</p></div>)}</div><form className="terminal-input" onSubmit={e=>{e.preventDefault();execute(value)}}><label htmlFor="terminal-command">❯</label><input id="terminal-command" aria-label="Developer terminal command" ref={inp} value={value} onChange={e=>setValue(e.target.value)} placeholder="Type a command…" autoComplete="off" spellCheck={false} onKeyDown={e=>{if(e.key==='ArrowUp'){e.preventDefault();const i=Math.max(0,index-1);setIndex(i);setValue(history[i]??'')}else if(e.key==='ArrowDown'){e.preventDefault();const i=Math.min(history.length,index+1);setIndex(i);setValue(history[i]??'')}else if(e.key==='Tab'&&value){const matches=commands.filter(x=>x.startsWith(value));if(matches.length===1){e.preventDefault();setValue(matches[0])}}}}/><button type="submit" aria-label="Run command">↵</button></form><div className="suggestions">{commands.slice(0,10).map(c=><button key={c} onClick={()=>execute(c)}>{c}</button>)}</div></div>
}
function Demo({motion}:{motion:boolean}){const laptop=useRef<HTMLDivElement>(null);useEffect(()=>{const update=()=>{if(!motion||!laptop.current)return;const b=laptop.current.getBoundingClientRect();const tilt=Math.max(-5,Math.min(5,(b.top+b.height/2-innerHeight/2)/95));laptop.current.style.setProperty('--rx',tilt+'deg')};addEventListener('scroll',update,{passive:true});update();return()=>removeEventListener('scroll',update)},[motion]);const [active,setActive]=useState(0);const item=demo[active];const [failed,setFailed]=useState(false);const [media,setMedia]=useState<{index:number;src:string;motion:boolean}|null>(null);useEffect(()=>{let live=true;setFailed(false);demoModules['./demoMedia/'+active+'.ts']?.().then(m=>{if(live)setMedia({index:active,src:motion?m.default.motion:m.default.still,motion})}).catch(()=>{if(live)setFailed(true)});return()=>{live=false}},[active,motion]);return <div className="product"><div className="laptop-wrap" ref={laptop}><div className="laptop"><div className="screen"><div className="desktop"><span>Windows 11</span><span>6:32 PM</span></div><div className="preview-stage" key={active}>{failed?<a className="preview-loading" href={asset+'images/current-v1.0/'+item[1]}>View original {item[0]} artwork ↗</a>:media&&media.index===active&&media.motion===motion?<img onError={()=>setFailed(true)} src={media.src} alt={item[0]+' — actual Dynamic Island app preview with simulated data'} loading="lazy"/>:<p role="status" className="preview-loading">Loading {item[0]}…</p>}</div><div className="taskbar"><span>▦</span><span>⌕</span><span>◉</span><span>▱</span></div></div></div><div className="laptop-base"/><p className="small-note">INTERACTIVE DEMO · SIMULATED DEVICE DATA · VERIFIED APP ARTWORK</p></div><div className="demo-controls" aria-label="Select application demo">{demo.map((d,i)=><button key={d[0]} aria-pressed={active===i} onClick={()=>setActive(i)} style={{'--tone':d[4]} as React.CSSProperties}><span aria-hidden="true">{d[3]}</span>{d[0]}</button>)}</div><div className="demo-description" aria-live="polite"><strong>{item[0]}</strong><span>{item[5]}</span></div></div>}
function SkillGrid(){const [filter,setFilter]=useState<typeof categories[number]>('All');const [stage,setStage]=useState<'All'|'Demonstrated'|'Learning'>('All');const filtered=skills.filter(s=>(filter==='All'||filter===s[1])&&(stage==='All'||stage===s[2]));return <><div className="filters"><div aria-label="Technology categories">{categories.map(c=><button aria-pressed={filter===c} key={c} onClick={()=>setFilter(c)}>{c}</button>)}</div><div aria-label="Experience filters">{(['All','Demonstrated','Learning'] as const).map(c=><button aria-pressed={stage===c} key={c} onClick={()=>setStage(c)}>{c}</button>)}</div></div><p className="sr-only" role="status">{filtered.length} technologies shown</p><div className="skill-grid">{filtered.map(s=><article key={s[0]} className="skill" style={{'--tone':s[4]} as React.CSSProperties}><div className="skill-icon"><img src={'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(icons[s[3]]??'')} alt="" width="36" height="36"/></div><strong>{s[0]}</strong><small>{s[2]}</small></article>)}</div>{filtered.length===0&&<p>No technology in this filter.</p>}</>}
function Journey(){const [selected,setSelected]=useState(0);return <div className="journey-panel">{art('journey')}<div className="roadmap-controls">{roadmap.map((r,i)=><button key={r[0]} style={{'--tone':r[2]} as React.CSSProperties} aria-pressed={selected===i} onClick={()=>setSelected(i)}><span>{String(i+1).padStart(2,'0')}</span>{r[0]}<small>{r[1]}</small></button>)}</div><div className="journey-detail" role="status" style={{'--tone':roadmap[selected][2]} as React.CSSProperties}><p className="eyebrow">{roadmap[selected][1]}</p><h3>{roadmap[selected][0]}</h3><p>{roadmap[selected][3]}</p></div></div>}
function City(){
 const [snapshot,setSnapshot]=useState(()=>parseActivitySnapshot(snapshotData));
 const [selectedDate,setSelectedDate]=useState<string|null>(null);
 const [reset,setReset]=useState(0);
 const [status,setStatus]=useState<'checking'|'current'|'fallback'>('checking');
 const [checkedAt,setCheckedAt]=useState<string|null>(null);
 const request=useRef<AbortController|null>(null);
 const refresh=useCallback(async()=>{
  request.current?.abort();
  const controller=new AbortController();request.current=controller;setStatus('checking');
  const timeout=setTimeout(()=>controller.abort(),12000);
  try{
   const response=await fetch(activityFeed,{cache:'no-store',signal:controller.signal});
   if(!response.ok)throw new Error('Contribution feed unavailable');
   const incoming=parseActivitySnapshot(await response.json());
   if(request.current!==controller)return;
   setSnapshot(previous=>incoming.through<previous.through?previous:(JSON.stringify(incoming)===JSON.stringify(previous)?previous:incoming));
   setCheckedAt(new Date().toISOString());setStatus('current');
  }catch{
   if(request.current===controller)setStatus('fallback');
  }finally{clearTimeout(timeout)}
 },[]);
 useEffect(()=>{
  void refresh();const interval=window.setInterval(()=>void refresh(),5*60*1000);
  return()=>{window.clearInterval(interval);const controller=request.current;request.current=null;controller?.abort()};
 },[refresh]);
 const {days,through,total}=snapshot;
 const selected=days.find(d=>d.date===selectedDate)??days[days.length-1];
 return <div className="city">
  <div className="city-head"><div><span className="city-number">{total}</span><p>public contributions · data through {through}</p></div><div className="actions"><button type="button" className="secondary" onClick={()=>setReset(r=>r+1)}>Reset view</button><button type="button" className="secondary" disabled={status==='checking'} onClick={()=>void refresh()}>{status==='checking'?'Checking…':'Refresh data'}</button></div></div>
  <div className="city-stage">{art('city',{days,onDay:d=>setSelectedDate(d.date),reset})}<div className="city-tooltip" aria-hidden="true">{selected.date} · {selected.count} contributions</div></div>
  <p className="small-note" role="status">{status==='fallback'?'Showing the last verified snapshot; refresh unavailable.':status==='checking'?'Checking the public contribution feed…':'Synced with the public README data feed.'}{checkedAt&&<> Last successful check: <time dateTime={checkedAt}>{new Date(checkedAt).toLocaleString()}</time>.</>}</p>
  <p className="small-note">Drag to rotate · hover a building to inspect a day · GitHub and image caching may delay updates.</p><div className="city-controls"><label htmlFor="activity-date">Inspect a date</label><input id="activity-date" type="range" min="0" max={days.length-1} value={days.findIndex(d=>d.date===selected.date)} onChange={e=>setSelectedDate(days[Number(e.target.value)].date)}/><output>{selected.date}: {selected.count} contributions</output></div><a className="text-link" href={github+'?tab=overview'}>View native GitHub activity ↗</a> · <a className="text-link" href={activityFeed}>Public data ↗</a></div>
}

function App(){
const [theme,setTheme]=useState<'dark'|'light'>(()=>{try{return localStorage.getItem('roshan-theme')==='light'?'light':'dark'}catch{return 'dark'}});
const [motion,setMotion]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches);const [active,setActive]=useState('top');const [progress,setProgress]=useState(0);const [copied,setCopied]=useState(false);const toggleTheme=()=>setTheme(t=>t==='dark'?'light':'dark');
useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('roshan-theme',theme)}catch{/* storage optional */}},[theme]);
useEffect(()=>{const q=matchMedia('(prefers-reduced-motion: reduce)');const change=()=>setMotion(!q.matches);q.addEventListener('change',change);const update=()=>{const h=document.documentElement.scrollHeight-innerHeight;setProgress(h>0?scrollY/h:0);let selected='top';for(const n of nav){if((document.getElementById(n[1])?.getBoundingClientRect().top??999)<160)selected=n[1]}setActive(selected)};addEventListener('scroll',update,{passive:true});update();return()=>{q.removeEventListener('change',change);removeEventListener('scroll',update)}},[]);
const magnet=(e:React.PointerEvent<HTMLAnchorElement>)=>{if(!motion||e.pointerType!=='mouse')return;const b=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--mx',((e.clientX-b.left-b.width/2)*.09)+'px');e.currentTarget.style.setProperty('--my',((e.clientY-b.top-b.height/2)*.12)+'px')};const unmagnet=(e:React.PointerEvent<HTMLAnchorElement>)=>{e.currentTarget.style.setProperty('--mx','0px');e.currentTarget.style.setProperty('--my','0px')};const copy=async()=>{try{await navigator.clipboard.writeText(email);setCopied(true);setTimeout(()=>setCopied(false),2500)}catch{setCopied(false)}};
return <><a className="skip" href="#main">Skip to content</a><div className="progress" style={{width:progress*100+'%'}}/><header className="dock"><a className="brand" href="#top"><img src={avatar} alt="" width="38" height="38"/><span>Roshan.</span></a><nav aria-label="Primary">{nav.map(n=><a href={'#'+n[1]} key={n[1]} aria-current={active===n[1]?'location':undefined}><span aria-hidden="true">{n[2]}</span>{n[0]}</a>)}</nav><button className="theme" aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' theme'} onClick={toggleTheme}>{theme==='dark'?'☼':'☾'}</button></header>
<main id="main">
<section id="top" className="hero shell"><div className="hero-copy"><p className="eyebrow availability"><span/> OPEN TO INTERNSHIPS & TECHNICAL COLLABORATION</p><p className="hello">Hey, I'm</p><h1>Kodali<br/><span>Roshan.</span></h1><p className="role">AI/ML Engineering Student<br/><span>Python Developer · Creative Technologist</span></p><p className="lead">I build intelligent applications and interactive experiences that bring engineering and creativity together.</p><div className="actions"><a className="primary magnet" onPointerMove={magnet} onPointerLeave={unmagnet} href="#project">Explore My Work ↗</a><a className="secondary magnet" onPointerMove={magnet} onPointerLeave={unmagnet} href="#contact">Get in Touch</a><a className="secondary" href={github}>GitHub ↗</a></div></div><div className="hero-visual"><div className="atmosphere"/>{art('hero')}<div className="portrait"><img src={avatar} alt="Kodali Roshan's actual GitHub photograph" width="460" height="460"/></div>{['python','typescript','react','qt'].map((id,i)=><div className={'orbit-icon orbit-'+i} key={id}><img alt="" src={'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(icons[id]??'')}/></div>)}<div className="hero-caption"><span/> ENGINEERING × CREATIVITY</div></div><div className="hero-footer"><span>MOHAN BABU UNIVERSITY</span><span>B.TECH CSE · AI & ML</span><a href="#about">SCROLL TO EXPLORE ↓</a></div></section>
<section id="about" className="shell section"><p className="section-kicker blue">01 / ABOUT</p><h2>Curiosity, <span className="blue">made tangible.</span></h2><div className="bento"><article className="bento-card about"><p className="eyebrow">01 / THE DEVELOPER</p><div className="bento-body"><div><h3>Building with purpose.</h3><p>I'm pursuing a B.Tech in AI & ML at Mohan Babu University. My interests connect Python engineering, application design and intelligent tools.</p></div>{art('workstation')}</div></article><article className="bento-card ai"><p className="eyebrow">02 / ARTIFICIAL INTELLIGENCE</p>{art('brain')}<h3>Learning the future.</h3><p>Neural networks, NLP and applied machine learning.</p></article><article className="bento-card edu"><p className="eyebrow">03 / EDUCATION</p><div className="bento-emblem">⌑</div><h3>Mohan Babu University</h3><p>B.Tech CSE — Artificial Intelligence and Machine Learning.</p></article><article className="bento-card location"><p className="eyebrow">04 / LOCATION</p>{art('earth')}<h3>India</h3><p>Learning locally · connecting globally.</p></article><article className="bento-card open"><p className="eyebrow">05 / AVAILABILITY</p><h3><span className="status"/> Open to opportunities.</h3><p>AI/ML and Python engineering internships, collaborations and hackathons.</p></article><article className="bento-card motto"><p className="eyebrow">06 / PERSONAL MOTTO</p><h3>Veni.<br/>Vidi. Vici.</h3></article></div><Terminal toggleTheme={toggleTheme}/></section>
<section id="project" className="shell section"><p className="section-kicker violet">02 / FEATURED PROJECT</p><h2>One island. <span className="violet">Everyday focus.</span></h2><p className="section-intro">Dynamic Island for Windows brings the small, useful parts of desktop life into one compact companion.</p><Demo motion={motion}/><div className="project-detail"><div><p className="eyebrow">WINDOWS 11 · PYTHON / PYSIDE6</p><h3>Dynamic Island for Windows</h3><p>Music, device status, focus tools, weather, privacy indicators and optional AI in a thoughtfully designed desktop overlay.</p><div className="actions"><a href={project} className="primary">Explore Repository ↗</a><a href={release} className="secondary">Download for Windows ↗</a><a href={caseStudy} className="text-link">Engineering Case Study →</a></div></div><aside><strong>v1.0 · unsigned test build</strong><p>Trusted signing, exact source-to-binary reproduction and independent physical-device validation remain pending.</p></aside></div></section>
<section id="skills" className="shell section"><p className="section-kicker cyan">03 / ENGINEERING TOOLKIT</p><h2>Technology, <span className="cyan">in full colour.</span></h2><p className="section-intro">Tools used in projects and technologies I'm actively learning.</p><SkillGrid/></section>
<section id="journey" className="shell section"><p className="section-kicker pink">04 / THE AI & ML JOURNEY</p><h2>Learning with <span className="pink">intention.</span></h2><Journey/></section>
<section id="experience" className="shell section"><p className="section-kicker gold">05 / LEADERSHIP & EXPERIENCE</p><h2>Build together. <span className="gold">Grow together.</span></h2><div className="timeline">{experiences.map(([date,role,org,detail,color])=><article key={org} style={{'--tone':color} as React.CSSProperties}><div className="timeline-node"/><p className="eyebrow">{date}</p><h3>{role}</h3><strong>{org}</strong><p>{detail}</p></article>)}</div></section>
<section id="activity" className="shell section"><p className="section-kicker mint">06 / GITHUB ACTIVITY</p><h2>A year, <span className="mint">built in public.</span></h2><City/></section>
<section id="contact" className="shell section contact"><p className="section-kicker pink">07 / CONNECT</p><h2>Let's build something <span className="spectrum">extraordinary.</span></h2><p>Open to internships, technical collaborations and meaningful challenges.</p><div className="contact-actions"><a href={linkedin} className="platform linkedin">in <span>LinkedIn ↗</span></a><a href={github} className="platform github">◉ <span>GitHub ↗</span></a><a href={'mailto:'+email} className="platform mail">✉ <span>Email ↗</span></a><button className="secondary" onClick={copy}>{copied?'Copied!':'Copy email'}</button></div><p aria-live="polite" className="email">{copied?'Email copied to clipboard.':email}</p></section>
</main><footer><div className="aurora"/><div className="shell footer"><span>Kodali Roshan.</span><small>Veni. Vidi. Vici.</small><a href="#top">Back to top ↑</a></div></footer></>}
createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>);
