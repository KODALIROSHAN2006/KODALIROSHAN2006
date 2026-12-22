from pathlib import Path
import base64,json,math,html,datetime
BASE=Path(__file__).resolve().parents[1]
def put(path,s):
 p=BASE/path;p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s,encoding='utf-8')
def svg(w,h,title,body,defs='',style=''):
 return f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{w}" height="{h}" viewBox="0 0 {w} {h}" role="img"><title>{html.escape(title)}</title><defs>{defs}</defs>{style}{body}</svg>'
G='#00E5A0';M='#64FFDA';W='#F4F7F5';S='#B4C6C1'
font='Inter, Geist, Arial, sans-serif'
defs='''<linearGradient id="base" x2="100%" y2="100%"><stop stop-color="#030504"/><stop offset=".55" stop-color="#0A1212"/><stop offset="1" stop-color="#063629"/></linearGradient><radialGradient id="ambient"><stop stop-color="#00DDA0" stop-opacity=".26"/><stop offset="1" stop-color="#030504" stop-opacity="0"/></radialGradient><linearGradient id="glass" x1="0" y1="0" x2="100%" y2="100%"><stop stop-color="#36584F" stop-opacity=".68"/><stop offset=".23" stop-color="#102D27"/><stop offset=".75" stop-color="#081614"/><stop offset="1" stop-color="#1B3931"/></linearGradient><linearGradient id="edge" x1="0" y1="0" x2="100%" y2="100%"><stop stop-color="#CDFCF0"/><stop offset=".32" stop-color="#16A67B"/><stop offset=".65" stop-color="#0D493B"/><stop offset="1" stop-color="#6EE7B7"/></linearGradient><pattern id="grid" width="45" height="45" patternUnits="userSpaceOnUse"><path d="M45 0H0V45" fill="none" stroke="#B3EBDD" stroke-opacity=".055"/></pattern>'''
def tx(x,y,s,size=24,color=W,weight=500,extra=''):
 return f'<text x="{x}" y="{y}" font-family="{font}" font-size="{size}" font-weight="{weight}" fill="{color}" {extra}>{html.escape(s)}</text>'
def bg(w,h):
 return f'<rect width="{w}" height="{h}" rx="22" fill="url(#base)"/><rect width="{w}" height="{h}" rx="22" fill="url(#grid)"/><rect x="1" y="1" width="{w-2}" height="{h-2}" rx="21" fill="none" stroke="#35665A"/>'
portrait=base64.b64encode((BASE/'assets/portrait/github-avatar.jpg').read_bytes()).decode()
hero_defs=defs+ '<clipPath id="portraitClip"><circle cx="1360" cy="323" r="177"/></clipPath><radialGradient id="rim"><stop stop-color="#B7FFF0" stop-opacity=".08"/><stop offset=".80" stop-color="#052D24" stop-opacity=".6"/><stop offset="1" stop-color="#6EE7B7" stop-opacity=".85"/></radialGradient><clipPath id="outside"><rect width="1800" height="650" rx="27"/></clipPath>'
# Connected projected nodes: fixed coordinates, sparse enough to keep the portrait readable.
nodes=[(1060,107),(1190,82),(1510,96),(1682,158),(1740,330),(1653,517),(1500,585),(1186,565),(1038,441),(1052,291),(1132,186),(1600,280),(1549,454),(1214,504),(1559,141),(1262,63),(1744,449),(1066,542)]
pairs=[(0,1),(0,9),(0,10),(1,15),(1,10),(15,2),(2,14),(2,3),(3,4),(3,11),(4,16),(4,11),(16,5),(5,6),(5,12),(6,13),(6,12),(7,8),(7,13),(8,9),(8,17),(9,10),(10,15),(11,14),(11,12),(12,13),(13,17),(14,3),(17,7)]
network=''.join(f'<path d="M{nodes[a][0]} {nodes[a][1]}L{nodes[b][0]} {nodes[b][1]}"/>' for a,b in pairs)
pts=''.join(f'<circle cx="{x}" cy="{y}" r="{4 if i%4==0 else 2.5}" fill="{M if i%3==0 else G}" opacity=".{8 if i%3==0 else 5}"/>' for i,(x,y) in enumerate(nodes))
def orbit(i,rx,ry,angle,c):
 return f'<ellipse cx="1360" cy="323" rx="{rx}" ry="{ry}" transform="rotate({angle} 1360 323)" fill="none" stroke="{c}" stroke-width="2" stroke-opacity=".53"/><ellipse class="orb{i}" cx="1360" cy="323" rx="{rx}" ry="{ry}" transform="rotate({angle} 1360 323)" fill="none" stroke="{c}" stroke-width="3" stroke-dasharray="36 200" stroke-linecap="round" opacity=".7"/>'
def tile(x,y,label,symbol,color):
 return f'<g transform="translate({x},{y})"><g class="float"><rect y="5" width="92" height="67" rx="15" fill="#000" opacity=".48"/><rect width="92" height="67" rx="15" fill="url(#glass)" stroke="url(#edge)"/><text x="46" y="32" text-anchor="middle" font-family="monospace" font-size="23" fill="{color}" font-weight="700">{html.escape(symbol)}</text><text x="46" y="54" text-anchor="middle" fill="#D1E7E0" font-family="{font}" font-size="13">{html.escape(label)}</text></g></g>'
hero_body=f'''<g clip-path="url(#outside)">{bg(1800,650)}<ellipse cx="1360" cy="326" rx="540" ry="410" fill="url(#ambient)"/><path d="M935 0H1800V650H879Z" fill="#064E3B" opacity=".10"/><g stroke="#238268" stroke-width="1.5" fill="none" opacity=".48">{network}</g><g class="signal" stroke="#34D399" stroke-width="2.2" fill="none" stroke-dasharray="9 151" opacity=".62">{network}</g>{pts}
{orbit(1,300,158,-33,'#64FFDA')}{orbit(2,305,161,35,'#00D4FF')}{orbit(3,246,230,-9,'#10B981')}
<circle cx="1360" cy="331" r="204" fill="#000000" opacity=".35"/><circle cx="1360" cy="323" r="201" fill="url(#rim)" stroke="url(#edge)" stroke-width="3"/><circle cx="1360" cy="323" r="189" fill="#061712" stroke="#92F6D7" stroke-opacity=".6" stroke-width="1.4"/>
<image x="1183" y="146" width="354" height="354" xlink:href="data:image/jpeg;base64,{portrait}" clip-path="url(#portraitClip)" preserveAspectRatio="xMidYMid meet"/>
<circle cx="1360" cy="323" r="177" fill="none" stroke="#D5FFF1" stroke-opacity=".48" stroke-width="2"/><path d="M1225 189a190 190 0 0 1 194 -40" stroke="#F4F7F5" stroke-opacity=".65" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M1461 484a190 190 0 0 0 64 -69" stroke="#20C99A" stroke-opacity=".78" stroke-width="4" stroke-linecap="round" fill="none"/>
{tile(1066,139,'Python','Py','#60B6FF')}{tile(1550,119,'AI / ML','AI','#64FFDA')}{tile(1577,464,'Qt · UI','Qt','#70E3A3')}{tile(1098,478,'Git','< />','#A78BFA')}
<rect x="34" y="34" width="1732" height="582" rx="24" fill="none" stroke="#F4F7F5" stroke-opacity=".16"/>
{tx(88,111,"HELLO, I'M",19,M,700,'letter-spacing="5"')}
{tx(82,226,'KODALI ROSHAN',92,W,750,'letter-spacing="-3"')}
<rect x="86" y="254" width="790" height="2" fill="#10B981" opacity=".65"/>
{tx(86,308,'AI/ML Engineering Student',37,G,700)}{tx(88,354,'Python Developer · Creative Technologist',28,'#E2E8F0',500)}
{tx(88,428,'Building intelligent software and',28,'#CBD5E1')}{tx(88,466,'immersive digital experiences.',28,'#CBD5E1')}
<rect x="88" y="507" width="289" height="52" rx="26" fill="url(#glass)" stroke="#26976E"/>
<circle class="pulse" cx="117" cy="533" r="6" fill="#00E5A0"/>{tx(136,540,'OPEN TO INTERNSHIPS',19,M,700)}
{tx(88,600,'MOHAN BABU UNIVERSITY',17,'#9CA8A1',600,'letter-spacing="2"')}{tx(900,600,'VENI. VIDI. VICI.',16,'#A7F3D0',600,'text-anchor="end" letter-spacing="3"')}</g>'''
style='''<style>@keyframes signal{to{stroke-dashoffset:-160}}@keyframes orbit{to{stroke-dashoffset:-236}}@keyframes float{0%,100%{transform:translateY(0px)}50%{transform:translateY(-8px)}}@keyframes pulse{0%,100%{opacity:.65}50%{opacity:1}}@media(prefers-reduced-motion:no-preference){.signal{animation:signal 15s linear infinite}.orb1{animation:orbit 18s linear infinite}.orb2{animation:orbit 15s linear infinite reverse}.orb3{animation:orbit 16s linear infinite}.float{animation:float 9s ease-in-out infinite}.pulse{animation:pulse 5s ease-in-out infinite}}</style>'''
put('assets/hero/portrait-hero.svg',svg(1800,650,"Kodali Roshan · original GitHub photograph · AI/ML Engineering student",hero_body,hero_defs,style))
put('assets/hero/portrait-hero-static.svg',svg(1800,650,"Kodali Roshan · original GitHub photograph · AI/ML Engineering student",hero_body,hero_defs))
# Buttons, all native Markdown links around independent SVG images.
def button(label,icon):
 s=f'<rect x="3" y="6" width="184" height="46" rx="11" fill="#020907" opacity=".75"/><rect x="1" y="1" width="188" height="47" rx="11" fill="url(#glass)" stroke="url(#edge)"/><rect x="12" y="10" width="30" height="29" rx="7" fill="#093D2D"/>{tx(27,31,icon,17,M,700,'text-anchor="middle"')}{tx(52,31,label,15,W,700)}<path d="M172 19l7 6-7 6" stroke="#64FFDA" stroke-width="1.7" fill="none"/>'
 return svg(190,53,label,s,defs)
for k,label,icon in [('about','About Me','i'),('project','Project','<>'),('skills','Skills','⌘'),('experience','Experience','↗'),('activity','Activity','▥'),('connect','Connect','@')]:put(f'assets/navigation/{k}.svg',button(label,icon))
for k,label,icon in [('source','Source code','<>'),('demo','Demo','▶'),('download','Windows EXE','↓'),('case-study','Case study','↗'),('website','3D portfolio','◈')]:put(f'assets/social/{k}.svg',button(label,icon))
# Six compact cards with subtle 2.5D vector illustrations.
def cube(x,y,n=34,color='#10B981'):
 return f'<g transform="translate({x} {y})"><path d="M0 {n/2}L{n} 0L{2*n} {n/2}L{n} {n}" fill="{color}" opacity=".55"/><path d="M0 {n/2}V{n*1.5}L{n} {2*n}V{n}" fill="#063D30"/><path d="M{n} {n}L{2*n} {n/2}V{n*1.5}L{n} {2*n}" fill="#0C8B69"/><path d="M0 {n/2}L{n} 0L{2*n} {n/2}" stroke="#94FADF" opacity=".7" fill="none"/></g>'
def card(title,lines,icon):
 b=bg(430,164)+f'<rect x="14" y="15" width="402" height="133" rx="16" fill="url(#glass)" opacity=".66"/>{tx(29,38,title,16,M,700,"letter-spacing=\"1.5\"")}'
 for i,l in enumerate(lines):b+=tx(29,70+i*23,l,19 if i==0 else 16,W if i==0 else S,700 if i==0 else 500)
 b+=icon
 return svg(430,164,title+' — '+', '.join(lines),b,defs)
work='<g transform="translate(316 53)"><rect width="85" height="50" rx="6" fill="#091514" stroke="#88DEBF"/><path d="M10 10H67V35H10Z" fill="#144F41"/><path d="M14 18h20m-20 7h35m-35 7h28" stroke="#6EE7B7" stroke-width="2"/><path d="M30 50v10h25V50M12 62h61" stroke="#76A99B" fill="none" stroke-width="3"/></g>'
sphere='<g fill="none" stroke="#64FFDA" stroke-opacity=".7"><circle cx="358" cy="91" r="40"/><ellipse cx="358" cy="91" rx="21" ry="40"/><ellipse cx="358" cy="91" rx="39" ry="17"/><path d="M318 91h80M358 51v80"/><circle cx="378" cy="75" r="4" fill="#00E5A0"/></g>'
put('assets/dashboard/about.svg',card("ABOUT ME",["Kodali Roshan","B.Tech CSE · AI & ML","Mohan Babu University"],work))
put('assets/dashboard/focus.svg',card("CURRENT FOCUS",["Intelligent software","AI · Machine Learning","Python Engineering"],sphere))
put('assets/dashboard/location.svg',card("LOCATION",["India","Engineering student","Open to collaboration"],sphere))
put('assets/dashboard/availability.svg',card("AVAILABILITY",["Open to internships","Open-source collaboration","Hackathons"],'<circle cx="358" cy="88" r="27" fill="#064E3B" stroke="#64FFDA" stroke-width="2"/><circle cx="358" cy="88" r="10" fill="#00E5A0"/><circle cx="358" cy="88" r="39" fill="none" stroke="#00E5A0" stroke-width="1" opacity=".35"/>'))
put('assets/dashboard/exploring.svg',card("EXPLORING",["Applied AI","Deep Learning · NLP","Large Language Models"],cube(312,45,30)+cube(344,75,27)))
put('assets/dashboard/philosophy.svg',card("PHILOSOPHY",["Veni. Vidi. Vici.","Design with precision.","Build with purpose."],'<g transform="translate(329 61)" fill="none" stroke="#64FFDA" stroke-width="3"><path d="M0 22L22 0L44 22L22 44Z"/><path d="M22 0V44M0 22h44" opacity=".5"/></g>'))
# Terminal is always readable; a blinking cursor and traveling prompt highlight are decorative.
terminal=[('whoami','Kodali Roshan'),('education','B.Tech CSE — Artificial Intelligence & Machine Learning'),('university','Mohan Babu University'),('specialization','Python · Machine Learning · Desktop Engineering'),('current_project','Dynamic Island for Windows'),('availability','Open to AI/ML and Python engineering internships'),('motto','Veni. Vidi. Vici.')]
b=bg(1120,392)+'<rect x="20" y="20" width="1080" height="351" rx="16" fill="#070E0D" stroke="#31594F"/><circle cx="48" cy="42" r="6" fill="#FF625F"/><circle cx="67" cy="42" r="6" fill="#F5BD4F"/><circle cx="86" cy="42" r="6" fill="#32CC65"/>'+tx(560,48,'roshan — developer terminal',15,S,500,'text-anchor="middle"')+'<path d="M20 62H1100" stroke="#213D35"/>'
for i,(cmd,ans) in enumerate(terminal):
 y=91+i*38;b+=f'<text x="45" y="{y}" fill="#64FFDA" font-family="monospace" font-size="18">$ {cmd}</text><text x="315" y="{y}" fill="#E2E8F0" font-family="monospace" font-size="17">{html.escape(ans)}</text>'
b+='<rect class="cursor" x="530" y="306" width="10" height="21" rx="1" fill="#00E5A0"/>'
put('assets/animations/terminal.svg',svg(1120,392,'Developer terminal: Kodali Roshan, AI/ML student, Dynamic Island, open to internships',b,defs,'<style>@keyframes blink{50%{opacity:.25}}@media(prefers-reduced-motion:no-preference){.cursor{animation:blink 1.8s ease-in-out infinite}}</style>'))
# Discrete isometric city, actual calendar data; columns use a consistent 2.1px per contribution.
data=json.loads((BASE/'assets/contribution/data.json').read_text())
start=datetime.date(2026,1,1)
blocks=[]
for ds,v in data.items():
 dt=datetime.date.fromisoformat(ds);delta=(dt-start).days;week=delta//7;day=delta%7
 x=53+week*19+day*10;y=177-day*7+week*.96
 blocks.append((y,x,v,ds))
b=bg(1120,355)+tx(40,43,'CONTRIBUTION CITY',29,W,700)+tx(40,71,f'{sum(data.values())} public-profile contributions · 1 Jan–22 Dec 2026 (UTC snapshot)',17,M,500)
for y,x,v,d in sorted(blocks):
 w=15;h=7;rise=v*2.1
 b+=f'<path d="M{x} {y}l{w} -{h} {w} {h} -{w} {h}Z" fill="#10271F" stroke="#25533F" stroke-width=".6"/>'
 if v:
  b+=f'<g><title>{d}: {v} contributions</title><path d="M{x} {y}v-{rise}l{w} -{h}v{rise}Z" fill="#107054"/><path d="M{x+w} {y-h}v-{rise}l{w} {h}v{rise}Z" fill="#064E3B"/><path d="M{x} {y-rise}l{w} -{h} {w} {h} -{w} {h}Z" fill="{G}" stroke="#B6FCE9" stroke-width=".7"/></g>'
b+=tx(40,323,'Each tile = one day · building height = proportional to contribution count · not a performance rating',16,S,500)
put('assets/contribution/city.svg',svg(1120,355,'Dated GitHub contribution city. Buildings use genuine contribution counts.',b,defs))
# 7 stage perspective pathway, real geometry; learning labels not mastery.
stages=[('Python','Demonstrated'),('Data analysis','Exploring'),('ML models','Exploring'),('Deep learning','Future'),('NLP / LLMs','Exploring'),('Generative AI','Future'),('Deployment','Future')]
b=bg(1120,285)+tx(39,45,'AI/ML LEARNING JOURNEY',25,W,700)+tx(39,70,'Demonstrated · Learning · Future goals',16,M)
for i,(n,status) in enumerate(stages):
 x=80+i*160;y=135+(i%2)*30;col=G if status=='Demonstrated' else '#064E3B' if status=='Exploring' else '#223D37'
 if i<6:b+=f'<path d="M{x+38} {y+15}L{x+155} {135+((i+1)%2)*30+15}" stroke="#3B8E70" stroke-width="2.5" stroke-dasharray="6 7"/>'
 b+=f'<path d="M{x-45} {y+17}L{x} {y-4}L{x+45} {y+17}L{x} {y+38}Z" fill="{col}" stroke="#64FFDA"/><path d="M{x-45} {y+17}v12L{x} {y+50}v-12Z" fill="#063D30"/><path d="M{x} {y+38}L{x+45} {y+17}v12L{x} {y+50}Z" fill="#0B674E"/>{tx(x,223,n,16,W,700,"text-anchor=\"middle\"")}{tx(x,248,status,14,M if status!="Future" else S,500,"text-anchor=\"middle\"")}'
put('assets/roadmap/platforms.svg',svg(1120,285,'Seven learning stages with honest status labels',b,defs))
# Footer no monogram.
b=bg(1600,230)+'<ellipse cx="800" cy="240" rx="850" ry="170" fill="url(#ambient)"/><path class="horizon" d="M45 195Q800 132 1555 195" fill="none" stroke="#34D399" stroke-width="2.2" stroke-dasharray="80 25"/>'+tx(800,88,"LET’S BUILD SOMETHING EXTRAORDINARY.",38,W,700,'text-anchor="middle"')+tx(800,133,'KODALI ROSHAN',24,M,700,'text-anchor="middle" letter-spacing="3"')+tx(800,167,'VENI. VIDI. VICI.',17,S,600,'text-anchor="middle" letter-spacing="5"')
put('assets/footer/horizon.svg',svg(1600,230,'Let’s build something extraordinary. Kodali Roshan. Veni. Vidi. Vici.',b,defs,'<style>@keyframes flow{to{stroke-dashoffset:-105}}@media(prefers-reduced-motion:no-preference){.horizon{animation:flow 12s linear infinite}}</style>'))
