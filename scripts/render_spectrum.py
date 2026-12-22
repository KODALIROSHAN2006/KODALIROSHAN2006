from pathlib import Path
import base64, json, math, html, datetime, random, re
ROOT=Path(__file__).resolve().parents[1]
A=ROOT/'assets'
W='#F8FAFC'; MUT='#A1A1AA'; BLUE='#3B82F6'; VIOLET='#8B5CF6'; CYAN='#22D3EE'; MINT='#34D399'; ROSE='#F472B6'; PINK='#D946EF'; GOLD='#FBBF24'; ORANGE='#FB923C'
def tx(x,y,s,size=24,color=W,weight=500,attr=''):
 return f'<text x="{x}" y="{y}" font-family="Arial, Helvetica, sans-serif" font-size="{size}" font-weight="{weight}" fill="{color}" {attr}>{html.escape(s)}</text>'
def save(path,w,h,title,b,defs='',style=''):
 p=A/path;p.parent.mkdir(parents=True,exist_ok=True)
 b=b.replace('opacity=.4','opacity=".4"')
 p.write_text(f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img"><title>{html.escape(title)}</title><defs>{defs}</defs>{style}{b}</svg>')
def grad(id,c1,c2,other=''):
 return f'<linearGradient id="{id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/>{other}</linearGradient>'
def glow(id,color,opacity='.32'):
 return f'<radialGradient id="{id}"><stop stop-color="{color}" stop-opacity="{opacity}"/><stop offset="1" stop-color="{color}" stop-opacity="0"/></radialGradient>'
def rect(x,y,w,h,r=24,fill='#11131D',stroke='#34394A'):
 return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" stroke="{stroke}" stroke-width="1"/>'
def clip(id,x,y,w,h,r=25):return f'<clipPath id="{id}"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}"/></clipPath>'
def ellipse(x,y,rx,ry,fill,more=''):return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{fill}" {more}/>'
def line(x,y,x2,y2,color,width=1,opacity=1):return f'<path d="M{x} {y}L{x2} {y2}" stroke="{color}" stroke-width="{width}" opacity="{opacity}" fill="none"/>'
def circle(x,y,r,fill,more=''):return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" {more}/>'
def animate(css):return '<style>@media(prefers-reduced-motion:no-preference){'+css+'}</style>'
def panel(w,h,c1='#080B14',c2='#11131D'):
 return grad('base',c1,c2)+clip('frame',0,0,w,h,27)
def bg(w,h):return rect(0.5,0.5,w-1,h-1,27,'url(#base)','#313747')
portrait=base64.b64encode((A/'portrait/github-avatar.jpg').read_bytes()).decode()
# Hero: asymmetric editorial composition, layered iridescent orbital portrait, visible static first frame.
D=panel(1800,650,'#050508','#0d1227')+glow('blue',BLUE,'.47')+glow('violet',VIOLET,'.44')+glow('cyan',CYAN,'.18')+glow('pink',ROSE,'.16')+grad('chrome','#E3E8FF','#6D4AE7')+grad('name','#FFFFFF','#BCC8FF')+grad('accent','#22D3EE','#C4B5FD')+'<clipPath id="portrait"><circle cx="1350" cy="322" r="174"/></clipPath><linearGradient id="orbit" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#E6F7FF"/><stop offset=".22" stop-color="#60A5FA"/><stop offset=".52" stop-color="#8B5CF6"/><stop offset=".75" stop-color="#F472B6"/><stop offset="1" stop-color="#22D3EE"/></linearGradient>'
b=bg(1800,650)+ '<g clip-path="url(#frame)">'+ellipse(1380,344,545,433,'url(#blue)')+ellipse(1560,160,450,320,'url(#violet)')+ellipse(1290,520,350,250,'url(#pink)')+ellipse(1730,473,225,170,'url(#cyan)')
for i in range(7):
 b+=f'<path d="M{700+i*23} 650Q{1200+i*55} {315-i*20} {1800+i*35} {50+i*28}" fill="none" stroke="#9DB2FE" stroke-opacity=".11" stroke-width="1.5"/>'
rng=random.Random(160)
pts=[(rng.randint(1010,1770),rng.randint(40,610)) for _ in range(51)]
for i,(x,y) in enumerate(pts):
 if i%2==0:
  x2,y2=pts[(i+7)%len(pts)];b+=line(x,y,x2,y2,'#8BA8FF',1,.16)
 b+=circle(x,y,3 if i%4==0 else 1.7,[CYAN,VIOLET,ROSE,'#B5CBFF'][i%4],f'opacity="{.32+(i%4)*.13}"')
for rx,ry,ang in [(298,123,-26),(290,129,31),(249,215,-3)]:
 b+=ellipse(1350,322,rx,ry,'none',f'transform="rotate({ang} 1350 322)" stroke="#262A51" stroke-width="12" opacity=".7"')+ellipse(1350,322,rx,ry,'none',f'transform="rotate({ang} 1350 322)" stroke="url(#orbit)" stroke-width="3" opacity=".9"')
 b+=ellipse(1350,322,rx,ry,'none',f'class="orbit" transform="rotate({ang} 1350 322)" stroke="#E7E9FF" stroke-width="4" stroke-dasharray="38 540" stroke-linecap="round" opacity=".75"')
b+=circle(1350,335,199,'#01020A','opacity=".8"')+circle(1350,322,200,'#0E1025','stroke="url(#orbit)" stroke-width="7"')+circle(1350,322,184,'#1E2446','stroke="#C4B5FD" stroke-opacity=".6" stroke-width="1"')
b+=f'<image x="1176" y="148" width="348" height="348" xlink:href="data:image/jpeg;base64,{portrait}" clip-path="url(#portrait)" preserveAspectRatio="xMidYMid meet"/>'+circle(1350,322,174,'none','stroke="#F8FAFC" stroke-opacity=".75" stroke-width="1.6"')
def chip(x,y,tag,label,col,delay):
 return f'<g transform="translate({x},{y})"><g class="float" style="animation-delay:{delay}s">{rect(0,9,112,76,15,"#020308","#090B18")}{rect(0,0,112,77,15,"#15192C",col)}{ellipse(56,1,46,2,col,"opacity=.4")}{tx(56,35,tag,26,col,700,"text-anchor=\"middle\"")}{tx(56,58,label,13,W,600,"text-anchor=\"middle\"")}</g></g>'
b+=chip(1046,126,'Py','PYTHON','#FBBF24',-1)+chip(1538,119,'AI','NEURAL',VIOLET,-3)+chip(1582,456,'Qt','DESKTOP',MINT,-5)+chip(1018,456,'</>','ENGINEER',CYAN,-7)
b+=tx(75,104,"Hey, I'm",32,'#B9C9FB',500)+tx(69,214,'Kodali',106,W,700,'letter-spacing="-5"')+tx(69,315,'Roshan.',106,'url(#name)',700,'letter-spacing="-5"')
b+='<path d="M76 342H669" stroke="url(#accent)" stroke-width="3" stroke-linecap="round"/>'
b+=tx(77,394,'AI/ML Engineering Student',37,'url(#accent)',700)+tx(77,442,'Python Developer · Creative Technologist',27,'#D7DFEF')
b+=tx(77,500,'I build intelligent applications and interactive experiences',24,'#AEB9D0')+tx(77,533,'that bring engineering and creativity together.',24,'#AEB9D0')
b+=rect(76,567,285,46,23,'#101B35','#477DF0')+circle(101,590,5,MINT)+tx(118,597,'OPEN TO INTERNSHIPS',18,'#DDE9FF',700)+tx(790,596,'VENI. VIDI. VICI.',16,'#A5ACC0',600,'text-anchor="end" letter-spacing="3"')+'</g>'
style=animate('@keyframes signal{to{stroke-dashoffset:-578}}@keyframes f{0%,100%{transform:translateY(0px)}50%{transform:translateY(-9px)}}.orbit{animation:signal 22s linear infinite}.float{animation:f 8s ease-in-out infinite}')
save(Path('hero/portrait-hero.svg'),1800,650,'Kodali Roshan · original photograph · blue violet cinematic orbit',b,D,style)
save(Path('hero/portrait-hero-static.svg'),1800,650,'Kodali Roshan · original photograph · blue violet cinematic orbit',b,D)
# Bento: six distinct compositions with unique forms; sizes intentionally asymmetrical.
D=panel(1200,630)+glow('ice',CYAN,'.35')+glow('violet',VIOLET,'.38')+glow('gold',GOLD,'.32')+glow('ocean',BLUE,'.31')+glow('mint',MINT,'.35')+glow('silver','#E4E4E7','.18')+grad('metal','#B7C5E2','#3F5074')+grad('sphere','#A78BFA','#4C1D95')
b=bg(1200,630)
def card(x,y,w,h,key,accent,title,sub,lines,art):
 global b
 b+=rect(x,y,w,h,21,'#0D111D','#2A3247')+ellipse(x+w-87,y+h*.43,min(w*.40,185),h*.47,f'url(#{key})')+f'<path d="M{x+23} {y+23}h32" stroke="{accent}" stroke-width="3" stroke-linecap="round"/>'+tx(x+23,y+48,title,17,accent,700,'letter-spacing="1.5"')+tx(x+23,y+84,sub,27,W,700)
 for i,s in enumerate(lines):b+=tx(x+23,y+114+i*24,s,17,'#C7D0E1')
 b+=f'<g transform="translate({x+w-148},{y+62})">{art}</g>'
work='<path d="M4 52L105 30L130 58L29 81Z" fill="#293D5D" stroke="#67E8F9"/><path d="M4 52V-4L105-22V30Z" fill="url(#metal)" stroke="#D8F6FF"/><path d="M10 44V2L99-15V24Z" fill="#091326"/><path d="M20 12l37-6m-37 17l58-9m-58 32l43-8" stroke="#67E8F9" stroke-width="2.5"/><path d="M29 81v5l101-23v-5" fill="#101525"/><path d="M34 63l58-13 12 9-58 13z" fill="#7EA6B5"/>'
ai='<g transform="translate(45 27)"><circle r="51" fill="url(#sphere)" stroke="#F0ABFC"/><g fill="none" stroke="#D8B4FE" stroke-width="1.4" opacity=".78"><ellipse rx="24" ry="51"/><ellipse rx="51" ry="19"/><ellipse rx="51" ry="36"/><path d="M-50 0H50M0-50V50M-34-36L40 26M-20 26L32-29"/></g><circle cx="-20" cy="-22" r="5" fill="#F472B6"/><circle cx="34" cy="23" r="4.5" fill="#22D3EE"/><circle cx="-36" cy="7" r="3.5" fill="#FBBF24"/></g>'
edu='<g transform="translate(9 24)"><path d="M0 9L48-11L96 9L48 29Z" fill="#FDE68A" stroke="#FFF3BD"/><path d="M15 17V41Q48 65 81 41V17L48 29Z" fill="#B45309" stroke="#FBBF24"/><path d="M96 9v47" stroke="#FFFFFF" stroke-width="2.6"/><circle cx="96" cy="57" r="4" fill="#FBBF24"/></g>'
earth='<g transform="translate(48 27)"><circle r="49" fill="#15386C" stroke="#93C5FD" stroke-width="1.5"/><g stroke="#7DD3FC" fill="none" opacity=".52"><ellipse rx="24" ry="49"/><ellipse rx="49" ry="22"/><path d="M-49 0H49M0 -49V49"/></g><path d="M-1-31L14-22L21-15L30-15L35-1L25 4L18 1L8 11L2 3L-12-6L-21-15L-13-25Z" fill="#67A7FF" opacity=".9"/><path d="M8 10L18 11L23 19L16 32L10 21Z" fill="#E4F6FF" stroke="#22D3EE"/><circle cx="17" cy="16" r="4" fill="#FB923C"/><circle cx="17" cy="16" r="10" fill="none" stroke="#FB923C" opacity=".7"/></g>'
ring='<g transform="translate(42 27)"><circle r="48" fill="#163042" stroke="#34D399" stroke-width="2"/><circle r="35" fill="#183C37" stroke="#96F8D5"/><path d="M-19 1l14 14L24-17" fill="none" stroke="#A7F3D0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>'
motto='<g transform="translate(45 28)"><path d="M-45-4L0-46L45-4L0 47Z" fill="url(#metal)" stroke="#F4F4F5"/><path d="M0-46L-19-4L0 47L19-4Z" fill="#A1A1AA" stroke="#FFFFFF" opacity=".65"/><path d="M-45-4H45M-19-4H19" stroke="#F8FAFC"/><circle cx="0" cy="-2" r="5" fill="#FFFFFF"/></g>'
card(15,15,705,190,'ice',CYAN,'01 · ABOUT','Engineer & maker',['B.Tech in CSE · AI & ML','Building thoughtful software experiences'],work)
card(733,15,452,190,'violet','#C084FC','02 · AI','Neural thinking',['Machine learning','Python & applied AI'],ai)
card(15,218,452,190,'gold',GOLD,'03 · EDUCATION','Mohan Babu',['University','B.Tech CSE · AI & ML'],edu)
card(480,218,705,190,'ocean','#60A5FA','04 · LOCATION','India',['Open to collaborations','Across disciplines and borders'],earth)
card(15,421,590,194,'mint',MINT,'05 · AVAILABILITY','Open to internships',['AI/ML · Python engineering','Open-source collaboration'],ring)
card(618,421,567,194,'silver','#E4E4E7','06 · MOTTO','Veni. Vidi. Vici.',['Design with precision.','Build with purpose.'],motto)
save(Path('dashboard/bento.svg'),1200,630,'Asymmetric bento: about, AI, education, India, internships and motto',b,D)
# Terminal: colourful syntax, output arranged in a single coherent macOS-like panel.
D=panel(1120,435)+glow('term',VIOLET,'.19')
b=bg(1120,435)+ellipse(930,40,320,175,'url(#term)')+rect(18,18,1084,399,17,'#080B14','#323A52')
for i,c in enumerate(['#FB7185','#FBBF24','#34D399']):b+=circle(47+i*20,39,6,c)
b+=tx(560,45,'roshan@portfolio  ·  zsh',15,'#A5AFC5',500,'text-anchor="middle"')+line(18,61,1102,61,'#29354A')
rows=[('whoami','Kodali Roshan',CYAN),('education','B.Tech CSE — Artificial Intelligence & Machine Learning',GOLD),('project','Dynamic Island for Windows',VIOLET),('skills','Python · Qt · TypeScript · React · Git',BLUE),('availability','AI/ML and Python engineering internships',MINT),('motto','Veni. Vidi. Vici.',ROSE)]
for i,(k,v,col) in enumerate(rows):
 y=102+i*49;b+=f'<text x="44" y="{y}" fill="#22D3EE" font-family="monospace" font-size="20">❯ <tspan fill="#F8FAFC">{k}</tspan></text><text x="290" y="{y}" font-family="monospace" font-size="18" fill="{col}">{html.escape(v)}</text>'
b+=tx(45,402,'❯',22,CYAN,700)+rect(69,381,10,23,2,'#B9D9FF','none').replace('<rect','<rect class="cursor"',1)
save(Path('animations/terminal.svg'),1120,435,'Developer terminal with identity, education, project, skills and availability',b,D,animate('@keyframes blink{50%{opacity:.18}}.cursor{animation:blink 1.5s step-end infinite}'))
# Technology tiles: preserve each exact source glyph while building a neutral dimensional enclosure.
colors={'python':'#3776AB','javascript':'#F7DF1E','typescript':'#3178C6','react':'#61DAFB','html5':'#E34F26','css':'#1572B6','pytorch':'#EE4C2C','nodedotjs':'#68A063','fastapi':'#009688','postgresql':'#4169E1','docker':'#2496ED','git':'#F05032','github':'#C0C4D0','figma':'#A259FF','threedotjs':'#C4C7CD','qt':'#41CD52','vite':'#A855F7'}
glyphs=json.loads((A/'icons/brand-glyphs.json').read_text())
for name,col in colors.items():
 g=glyphs[name]; title=html.unescape(g['title']); body=g['glyph']; fill=g['fill']
 if name=='python':
  body='<defs><clipPath id="python-lower"><path d="M0 13H24V24H0Z"/></clipPath></defs>'+body+'<g clip-path="url(#python-lower)" fill="#FFD343">'+body+'</g>' 
 if name=='figma':
  body='<path fill="#F24E1E" d="M12 0H7a4.5 4.5 0 000 9h5z"/><path fill="#FF7262" d="M12 0h4.5a4.5 4.5 0 110 9H12z"/><path fill="#A259FF" d="M12 9H7a4.5 4.5 0 000 9h5z"/><circle fill="#1ABCFE" cx="16.5" cy="13.5" r="4.5"/><path fill="#0ACF83" d="M12 18H7a4.5 4.5 0 104.5 4.5z"/>'
 if name=='css':fill='#1572B6'
 if name=='docker':fill='#2496ED'
 if name=='github' or name=='threedotjs':fill='#F8FAFC'
 D=grad('surface','#252B3C','#0A0C16')+glow('a',col,'.42')
 b=rect(5,9,140,130,22,'#020309','#11131D')+rect(4,3,142,131,21,'url(#surface)',col)+ellipse(75,63,67,54,'url(#a)')+rect(38,18,74,75,17,'#111827','#6F7890')+rect(40,20,70,70,15,'#111827',col)+f'<g transform="translate(49 29) scale(2.16)" fill="{fill}">{body}</g>'+tx(75,119,title,17,W,700,'text-anchor="middle"')
 save(Path(f'icons/{name}.svg'),150,145,title,b,D)
# Seven individually coloured isometric platforms, with animated connectors.
D=panel(1200,325)+glow('road',VIOLET,'.18')
b=bg(1200,325)+ellipse(610,145,590,230,'url(#road)')+tx(36,46,'A journey through AI & machine learning',30,W,700)+tx(37,73,'Engineering foundations → intelligent systems → responsible deployment',17,'#A5B4FC')
stages=[('Python','Demonstrated',BLUE),('Data analysis','Exploring',CYAN),('Machine learning','Exploring',VIOLET),('Deep learning','Next',ORANGE),('NLP / LLMs','Exploring',ROSE),('Generative AI','Next',PINK),('MLOps','Next',MINT)]
for i,(n,s,c) in enumerate(stages):
 x=90+i*170;y=125+(i%2)*34
 if i<6:b+=f'<path class="dash" d="M{x+56} {y+26}L{x+116} {125+((i+1)%2)*34+26}" fill="none" stroke="#8BA9D8" stroke-width="2.5" stroke-dasharray="7 6"/>'
 b+=f'<path d="M{x-52} {y+22}L{x} {y-5}L{x+52} {y+22}L{x} {y+49}Z" fill="{c}" fill-opacity=".68" stroke="{c}"/><path d="M{x-52} {y+22}v17L{x} {y+66}v-17Z" fill="{c}" fill-opacity=".28"/><path d="M{x} {y+49}L{x+52} {y+22}v17L{x} {y+66}Z" fill="{c}" fill-opacity=".46"/><path d="M{x-52} {y+22}L{x} {y-5}L{x+52} {y+22}" stroke="#F8FAFC" opacity=".75" fill="none"/>'+tx(x, y+30,str(i+1).zfill(2),20,W,700,'text-anchor="middle"')+tx(x,253,n,16,W,700,'text-anchor="middle"')+tx(x,277,s,15,c,600,'text-anchor="middle"')
save(Path('roadmap/platforms.svg'),1200,325,'Seven learning stages: Python, data analysis, ML, deep learning, NLP, GenAI, MLOps',b,D,animate('@keyframes travel{to{stroke-dashoffset:-26}}.dash{animation:travel 3s linear infinite}'))
# Contribution city: uses exact dated public snapshot, consistent height scale.
data=json.loads((A/'contribution/data.json').read_text());start=datetime.date.fromisoformat(min(data));D=panel(1200,380)+glow('city',BLUE,'.20')+glow('city2',VIOLET,'.22')
b=bg(1200,380)+ellipse(700,220,520,180,'url(#city)')+ellipse(300,220,340,170,'url(#city2)')+tx(38,49,'The work in motion',33,W,700)+tx(39,79,f'{sum(data.values())} GitHub contributions · 1 Jan–22 Dec 2026 (UTC snapshot)',18,'#A5B4FC')
blocks=[]
for d,v in data.items():
 delta=(datetime.date.fromisoformat(d)-start).days;week=delta//7;day=delta%7;x=54+week*20+day*11;y=210-day*8+week*.95;blocks.append((y,x,v,d))
for y,x,v,ds in sorted(blocks):
 w=16;h=8;rise=v*2.3
 b+=f'<path d="M{x} {y}l{w} -{h} {w} {h} -{w} {h}Z" fill="#1D273F" stroke="#405479" stroke-width=".55"/>'
 if v:
  c=BLUE if v<=2 else VIOLET if v<=5 else CYAN if v<=10 else MINT
  b+=f'<g><title>{ds}: {v} contributions</title><path d="M{x} {y}v-{rise}l{w} -{h}v{rise}Z" fill="{c}" fill-opacity=".7"/><path d="M{x+w} {y-h}v-{rise}l{w} {h}v{rise}Z" fill="{c}" fill-opacity=".33"/><path d="M{x} {y-rise}l{w} -{h} {w} {h} -{w} {h}Z" fill="{c}" stroke="#E0E7FF" stroke-opacity=".75" stroke-width=".7"/></g>'
b+=tx(38,343,'Height represents daily contribution count · source: public GitHub calendar',16,'#A1A1AA')
for i,(c,t) in enumerate([(BLUE,'1–2'),(VIOLET,'3–5'),(CYAN,'6–10'),(MINT,'11+')]):
 x=820+i*86;b+=rect(x,330,14,14,3,c,'none')+tx(x+21,343,t,14,'#D5D9E8')
save(Path('contribution/city.svg'),1200,380,'Dated public contribution snapshot, isometric column height proportional to each daily count',b,D)
# Timeline with distinct gold, blue, violet and orange accents, supporting accessible Markdown dates.
D=panel(1160,310)+glow('tl',VIOLET,'.18')
b=bg(1160,310)+ellipse(550,145,520,160,'url(#tl)')+line(110,108,1050,108,'#54617D',3,.8)
roles=[('CII YI YUVA','Road Safety Chairperson','Nov 2026 — Present',GOLD),('The Coding Club','Core team · 6 events','Sep 2026 — Present',BLUE),('ISTE','Former coordinator · 4 events','Jan — Aug 2026',VIOLET),('VIT Vellore','Sensor(a) 2.0 hackathon','graVITas 2026',ORANGE)]
for i,(n,role,date,col) in enumerate(roles):
 x=150+i*289
 b+=circle(x,108,15,'#0D1220',f'stroke="{col}" stroke-width="3"')+circle(x,108,6,col)+line(x,125,x,163,col,1.7,.75)+rect(x-132,164,264,118,15,'#131827',col)+tx(x,194,n,23,col,700,'text-anchor="middle"')+tx(x,221,role,15,W,600,'text-anchor="middle"')+tx(x,252,date,15,'#ADB9D2',500,'text-anchor="middle"')
b+=tx(35,50,'Leadership & experience',29,W,700)+tx(36,76,'A record of the roles, teams and events behind the work.',17,'#A1A1AA')
save(Path('experience/timeline.svg'),1160,310,'CII Yi YUVA, Coding Club, ISTE and VIT Vellore hackathon',b,D)
# Link buttons individually colored, premium glass accents.
for p in list((A/'social').glob('*.svg')):
 val=p.read_text();key=p.stem;col={'linkedin':'#0A66C2','email':ROSE,'github':'#D7DFEF','website':VIOLET,'source':CYAN,'demo':BLUE,'download':MINT,'case-study':GOLD}.get(key,BLUE)
 for old,new in {'#030504':'#050508','#0A1212':'#101525','#063629':'#1E2340','#00DDA0':col,'#36584F':col,'#102D27':'#1A2034','#081614':'#090E1B','#1B3931':'#222B48','#CDFCF0':'#E6EBFA','#16A67B':col,'#0D493B':'#283249','#6EE7B7':col,'#B3EBDD':'#C1D1F2','#020907':'#050508','#093D2D':'#202942','#64FFDA':col,'#D1E7E0':'#E2E8F0','#A7F3D0':'#D9DFEE'}.items():val=val.replace(old,new)
 p.write_text(val)
# Footer: distinct animated blue/violet/rose aurora ribbons, no monogram.
D=panel(1600,280,'#050508','#100B20')+glow('footer1',VIOLET,'.42')+glow('footer2',ROSE,'.27')+glow('footer3',CYAN,'.21')+grad('foot','#81A9FF','#F5A5F1')
b=bg(1600,280)+ellipse(350,300,630,210,'url(#footer1)')+ellipse(1130,275,590,230,'url(#footer2)')+ellipse(810,313,660,120,'url(#footer3)')
for i,c in enumerate([BLUE,VIOLET,ROSE,CYAN,MINT]):
 d=f'M-60 {235+i*8}Q{340+i*28} {95+i*15} 800 {228-i*8}T1665 {188+i*8}'
 b+=f'<path class="wave" style="animation-delay:{i*-2}s" d="{d}" stroke="{c}" stroke-width="{4-i*.52}" stroke-opacity=".56" fill="none" stroke-dasharray="280 75"/>'
b+=tx(800,95,"Let's build something extraordinary.",50,W,700,'text-anchor="middle"')+tx(800,142,'Kodali Roshan',29,'url(#foot)',700,'text-anchor="middle"')+tx(800,181,'VENI. VIDI. VICI.',18,'#D6D7E1',600,'text-anchor="middle" letter-spacing="5"')
save(Path('footer/horizon.svg'),1600,280,'Kodali Roshan · Veni. Vidi. Vici. · animated multicolour horizon',b,D,animate('@keyframes aurora{to{stroke-dashoffset:-355}}.wave{animation:aurora 19s linear infinite}'))
