import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const links = {
  github: 'https://github.com/KODALIROSHAN2006',
  project: 'https://github.com/KODALIROSHAN2006/Dynamic_Island',
  release: 'https://github.com/KODALIROSHAN2006/Dynamic_Island/releases/tag/v1.0',
  caseStudy: 'https://github.com/KODALIROSHAN2006/KODALIROSHAN2006/blob/main/docs/case-studies/dynamic-island.md',
  linkedin: 'https://www.linkedin.com/in/kodali-roshan-b3066640a/',
  mail: 'mailto:kodaliroshan06@gmail.com',
};
const hero = 'https://raw.githubusercontent.com/KODALIROSHAN2006/Dynamic_Island/fd1bffb6990c8391d30c2dbf3904c81d5073c1db/docs/branding/hero-banner.gif';
const still = 'https://raw.githubusercontent.com/KODALIROSHAN2006/Dynamic_Island/fd1bffb6990c8391d30c2dbf3904c81d5073c1db/docs/branding/hero-banner.png';
const nav = [['About','about'],['Project','project'],['Expertise','expertise'],['Journey','journey'],['Leadership','leadership'],['Contact','contact']] as const;
const demonstrated = ['Python','TypeScript','JavaScript','HTML5','CSS','Qt / PySide6','Three.js','Vite','Git','GitHub'];
const learning = ['ML fundamentals','PyTorch','Deep learning','NLP / LLMs','React','FastAPI','Node.js','SQL / PostgreSQL','Docker','Figma','REST APIs','UI/UX'];
const roadmap = [
  ['01','Engineering foundations','Python tooling, Git workflows, testing and product development.','Demonstrated'],
  ['02','Data & machine learning','Dataset quality, feature preparation, baseline models and transparent evaluation.','Current focus'],
  ['03','Deep learning & NLP','Study neural networks, PyTorch, language models and applied NLP.','Exploring'],
  ['04','Deployment & MLOps','Learn reproducible experiments, model deployment and monitoring.','Next'],
];
const experience = [
  ['NOV 2026 — PRESENT','Road Safety Chairperson','CII Young Indians (Yi) YUVA','Leadership and road-safety collaboration.'],
  ['SEP 2026 — PRESENT','Core Team Member','The Coding Club','Helped organize six events.'],
  ['JAN — AUG 2026','Former Coordinator','ISTE','Contributed to four events.'],
  ['2026','Hackathon Participant','VIT Vellore','Sensor(a) 2.0, graVITas 2026.'],
];
const nodes = [[30,140],[118,51],[128,220],[205,109],[248,25],[272,183],[361,79],[373,247],[450,138],[505,35],[530,225],[606,105],[626,290]];
const edges = [[0,1],[0,2],[1,3],[2,3],[2,5],[3,4],[3,5],[4,6],[5,6],[5,7],[6,8],[7,8],[6,9],[8,9],[8,10],[7,10],[9,11],[10,11],[10,12],[11,12],[3,7]];
function Network(){return <svg className="network" viewBox="0 0 660 330" aria-hidden="true"><defs><radialGradient id="node"><stop stopColor="#a6ffe3"/><stop offset="1" stopColor="#10b981"/></radialGradient></defs>{edges.map(([i,j],k)=><line key={k} x1={nodes[i][0]} y1={nodes[i][1]} x2={nodes[j][0]} y2={nodes[j][1]} />)}{nodes.map(([x,y],i)=><g key={i} style={{animationDelay:`${i*.27}s`}}><circle className="halo" cx={x} cy={y} r={16}/><circle cx={x} cy={y} r={i%3===0?4:2.5} fill="url(#node)"/></g>)}</svg>}
function App(){
  const [theme,setTheme]=useState<'dark'|'light'>(()=>{try{return localStorage.getItem('kr-theme')==='light'?'light':'dark'}catch{return 'dark'}});
  const [motion,setMotion]=useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('kr-theme',theme)}catch{/* Theme remains usable without storage. */}},[theme]);
  useEffect(()=>{const m=window.matchMedia('(prefers-reduced-motion: reduce)');const listener=()=>setMotion(!m.matches);m.addEventListener('change',listener);return()=>m.removeEventListener('change',listener)},[]);
  return <>
  <a className="skip" href="#main">Skip to content</a>
  <header><div className="nav-shell"><a className="brand" href="#top" aria-label="Kodali Roshan, home"><img className="avatar-small" src={import.meta.env.BASE_URL+'avatar.jpg'} width="36" height="36" alt=""/><span>ROSHAN<span className="brand-dot">.</span></span></a><nav aria-label="Primary">{nav.map(([label,id])=><a key={id} href={'#'+id}>{label}</a>)}</nav><button type="button" className="theme" onClick={()=>setTheme(theme==='dark'?'light':'dark')} aria-label={theme==='dark'?'Switch to light theme':'Switch to dark theme'}>{theme==='dark'?'☼':'☾'} <span>{theme==='dark'?'Light':'Dark'}</span></button></div></header>
  <main id="main">
  <section className="hero container" id="top" aria-labelledby="hero-title">
    <div className="hero-text"><p className="eyebrow"><span className="status-dot"/> OPEN TO INTERNSHIPS & COLLABORATION</p>
    <h1 id="hero-title">Kodali<br/><span className="gradient">Roshan.</span></h1>
    <p className="hero-role">AI & ML engineering student <span>·</span> Python developer</p>
    <p className="lead">I build intelligent applications, practical tools and thoughtful digital experiences.</p>
    <div className="actions"><a className="button primary" href="#project">Explore my featured work <span aria-hidden="true">↗</span></a><a className="button secondary" href={links.github}>GitHub profile</a></div></div>
    <div className="hero-art" aria-hidden="true"><div className="mesh"/><Network/><div className="orb"><div className="ring"/><div className="ring second"/><img src={import.meta.env.BASE_URL+'avatar.jpg'} width="460" height="460" alt=""/><small>BUILD WITH PURPOSE</small></div><span className="coord top">01 / ENGINEERING</span><span className="coord bottom">02 / EXPLORATION</span></div>
    <div className="hero-foot"><span>MOHAN BABU UNIVERSITY</span><span>B.TECH · CSE (AI & ML)</span><a href="#about">SCROLL TO EXPLORE ↓</a></div>
  </section>
  <section className="container section" id="about"><div className="section-label"><span>01</span> / ABOUT ME</div><h2>Curiosity, made <span className="gradient">practical.</span></h2><div className="about-grid"><div><p className="big-copy">I'm a B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Mohan Babu University.</p><p>I enjoy building Python desktop tools and interactive web experiences, learning through real projects, focused testing, clear documentation and thoughtful design.</p></div><dl className="facts"><div><dt>Current focus</dt><dd>Machine learning & Python engineering</dd></div><div><dt>Primary language</dt><dd>Python</dd></div><div><dt>Learning interests</dt><dd>AI · NLP · Desktop engineering</dd></div></dl></div><div className="terminal" aria-label="Developer profile summary"><div className="terminal-bar"><i/><i/><i/><span>developer.profile</span></div><code><span>$</span> whoami<br/>Kodali Roshan<br/><span>$</span> focus<br/>Python · Applied AI · Product engineering<br/><span>$</span> status<br/>Learning, building and open to collaboration.</code></div></section>
  <section className="container section" id="project"><div className="section-label"><span>02</span> / FEATURED PROJECT</div><h2>One island. <span className="gradient">Everyday focus.</span></h2><article className="project-card"><div className="project-image"><div className="laptop"><img src={motion?hero:still} alt="Dynamic Island for Windows product preview featuring actual app interface renders and synthetic demo data." width="1600" height="650" loading="lazy"/></div><div className="laptop-base"/>{!motion&&<p className="motion-note">Static preview for reduced-motion preference.</p>}</div><div className="project-body"><div><p className="eyebrow">DESKTOP COMPANION / WINDOWS 11</p><h3>Dynamic Island for Windows</h3><p>A compact desktop overlay bringing useful controls and information together without interrupting your focus. Music playback and lyrics when available, Bluetooth alerts, timer and Pomodoro, weather, clipboard history, privacy indicators and optional AI integration.</p><div className="chips">{['Python','PySide6 / Qt','Native Windows APIs'].map(x=><span key={x}>{x}</span>)}</div><div className="actions"><a className="button primary" href={links.project}>Explore project ↗</a><a className="button secondary" href={links.release}>Release v1.0 ↗</a><a className="text-link" href={links.caseStudy}>Engineering case study →</a></div></div><aside className="project-status"><p className="eyebrow">ENGINEERING NOTE</p><p>Modular UI, device adapters, service workers and automated baseline tests.</p><hr/><p><strong>v1.0</strong> is an unsigned test build. Exact source-to-binary reproduction, trusted signing and independent physical-device validation are pending.</p></aside></div></article></section>
  <section className="container section" id="expertise"><div className="section-label"><span>03</span> / TECHNOLOGY</div><h2>Tools for <span className="gradient">building better.</span></h2><div className="skills-grid"><article className="panel"><p className="eyebrow">01 / USED IN PROJECTS</p><h3>Engineering toolkit</h3><p>Technologies used in project code and development. No invented proficiency scores.</p><div className="chips">{demonstrated.map(s=><span key={s}>{s}</span>)}</div></article><article className="panel"><p className="eyebrow">02 / LEARNING & EXPLORING</p><h3>Growing capabilities</h3><p>Areas of active study and future practice, not claimed professional specializations.</p><div className="chips muted-chips">{learning.map(s=><span key={s}>{s}</span>)}</div></article></div></section>
  <section className="container section" id="journey"><div className="section-label"><span>04</span> / AI & ML LEARNING JOURNEY</div><h2>Learning with <span className="gradient">intention.</span></h2><p className="section-intro">From sound engineering fundamentals toward reproducible experiments with honest results and careful evaluation.</p><ol className="roadmap">{roadmap.map(([n,title,description,status])=><li key={n}><span className="road-num">{n}</span><span className="road-status">{status}</span><h3>{title}</h3><p>{description}</p></li>)}</ol><p className="callout"><strong>Next milestone:</strong> complete an ML experiment with a public dataset, transparent evaluation and a reproducible baseline before claiming model performance.</p></section>
  <section className="container section" id="leadership"><div className="section-label"><span>05</span> / LEADERSHIP & EXPERIENCE</div><h2>Build together. <span className="gradient">Grow together.</span></h2><div className="experience-grid">{experience.map(([date,role,org,description])=><article className="panel experience" key={org}><p className="eyebrow">{date}</p><h3>{role}</h3><p className="org">{org}</p><p>{description}</p></article>)}</div></section>
  <section className="container section" id="contact"><div className="contact-panel"><div className="section-label"><span>06</span> / COLLABORATION</div><h2>Let's build<br/><span className="gradient">something meaningful.</span></h2><p>Open to AI/ML and Python engineering internships, technical collaborations, open-source projects and hackathons.</p><div className="actions"><a className="button primary" href={links.mail}>Get in touch ↗</a><a className="button secondary" href={links.linkedin}>LinkedIn ↗</a><a className="text-link" href={links.github}>GitHub →</a></div><p className="email"><a href={links.github+'?tab=overview'}>View my native GitHub contribution activity ↗</a><br/>kodaliroshan06@gmail.com</p></div></section>
  </main><footer className="container footer"><span>KODALI ROSHAN</span><span>Veni. Vidi. Vici.</span><a href="#top">Back to top ↑</a></footer></>;
}
createRoot(document.getElementById('root')!).render(<StrictMode><App/></StrictMode>);
