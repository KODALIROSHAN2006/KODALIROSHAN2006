#!/usr/bin/env python3
"""Create the public Obsidian Gold atlas from GitHub's official contribution calendar.
No personal token, private contributions, tracking calls, or fabricated metrics."""
from html.parser import HTMLParser
from datetime import date, timedelta
from pathlib import Path
from urllib.request import Request, urlopen
import argparse, json, re, os, math, base64
from xml.sax.saxutils import escape
USER='KODALIROSHAN2006'
URL=f'https://github.com/users/{USER}/contributions'
class Calendar(HTMLParser):
 def __init__(self):
  super().__init__();self.days={};self.tooltips={};self.target=None;self.parts=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='td' and a.get('data-date') and a.get('id','').startswith('contribution-day-component-'):
   self.days[a['id']]=a['data-date']
  if tag=='tool-tip' and a.get('for','').startswith('contribution-day-component-'):
   self.target=a['for'];self.parts=[]
 def handle_data(self,s):
  if self.target:self.parts.append(s)
 def handle_endtag(self,tag):
  if tag=='tool-tip' and self.target:
   self.tooltips[self.target]=''.join(self.parts).strip();self.target=None
def fetch(url):
 headers={'User-Agent':'Obsidian-Gold-profile-refresh/1.0','Accept':'text/html,application/json'}
 if url.startswith('https://api.github.com/') and os.getenv('GITHUB_TOKEN'):
  headers['Authorization']='Bearer '+os.environ['GITHUB_TOKEN']
 with urlopen(Request(url,headers=headers),timeout=35) as r:return r.read()
def parse(html):
 p=Calendar();p.feed(html);out={}
 for key,d in p.days.items():
  s=p.tooltips.get(key,'')
  m=re.match(r'^(No|[\d,]+) contribution(?:s)? on ',s)
  if not m:raise ValueError(f'Missing or invalid contribution count for {d}')
  n=0 if m[1]=='No' else int(m[1].replace(',',''))
  if d in out:raise ValueError('Duplicate date')
  out[d]=n
 if not 350<=len(out)<=375:raise ValueError(f'Unexpected calendar size {len(out)}')
 days=sorted(out)
 if any((date.fromisoformat(b)-date.fromisoformat(a)).days!=1 for a,b in zip(days,days[1:])):raise ValueError('Gaps in calendar')
 if abs((date.today()-date.fromisoformat(days[-1])).days)>3:raise ValueError('Stale calendar')
 return dict(sorted(out.items()))
def repo_count():
 try:
  return int(json.loads(fetch(f'https://api.github.com/users/{USER}'))['public_repos'])
 except Exception:return None
def svg(days, repos, texture):
 keys=list(days); first=date.fromisoformat(keys[0]); last=date.fromisoformat(keys[-1]); total=sum(days.values());active=sum(n>0 for n in days.values())
 streak=0
 # The current day may still be in progress.
 vals=list(days.values()); i=len(vals)-1
 if vals[i]==0:i-=1
 while i>=0 and vals[i]>0:streak+=1;i-=1
 months={}
 for d,n in days.items():
  m=d[:7];months[m]=months.get(m,0)+n
 # Most recent 12 distinct calendar months, with any partial oldest month omitted from bars; all calendar days stay in city.
 months=list(months.items())[-12:]
 recent=months[-1][1]; mon=date.fromisoformat(months[-1][0]+'-01').strftime('%b').upper()
 tex='data:image/jpeg;base64,'+base64.b64encode(texture).decode()
 def t(x,y,s,size=12,fill='#ded1bc',weight=400,extra=''):
  return f'<text x="{x}" y="{y}" font-family="Arial,Helvetica,sans-serif" font-size="{size}" font-weight="{weight}" fill="{fill}" {extra}>{escape(str(s))}</text>'
 def poly(ps,fill,stroke='',extra=''):
  return '<polygon points="'+' '.join(f'{x:.2f},{y:.2f}' for x,y in ps)+f'" fill="{fill}" '+(f'stroke="{stroke}" stroke-width=".5" ' if stroke else '')+extra+'/>'
 out=['<svg xmlns="http://www.w3.org/2000/svg" width="1003" height="306" viewBox="0 0 1003 306" role="img">',f'<title>Public GitHub contribution atlas. Through {last}: {total} contributions, {active} active days, {streak}-day current streak. Daily pillar height represents real activity.</title>',
 '''<defs><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f6deb0"/><stop offset=".44" stop-color="#b68432"/><stop offset="1" stop-color="#6c4a24"/></linearGradient><linearGradient id="face" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#322516"/><stop offset=".55" stop-color="#aa7939"/><stop offset="1" stop-color="#e8bc73"/></linearGradient><linearGradient id="panel" x2="1" y2="1"><stop stop-color="#21211f"/><stop offset="1" stop-color="#0a0a09"/></linearGradient><clipPath id="p"><rect x="24" y="26" width="956" height="271" rx="17"/></clipPath></defs>
<style>@keyframes rise{0%{transform:scaleY(.08);opacity:.3}28%,83%{transform:scaleY(1);opacity:1}100%{opacity:.8}}.pillar,.bar{transform-box:fill-box;transform-origin:bottom;animation:rise 6s ease-in-out infinite}@keyframes shimmer{0%,100%{opacity:.28}50%{opacity:.8}}.shine{animation:shimmer 4s ease-in-out infinite}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style><rect width="1003" height="306" fill="#111110"/>''',
 f'<image href="{tex}" x="0" y="0" width="1003" height="306" preserveAspectRatio="xMidYMid slice" opacity=".72"/>',
 '<path d="M29 0H307L290 22H10Z" fill="url(#gold)" stroke="#b38a51"/><path d="M50 0H307L290 22H29Z" fill="#151412" opacity=".72"/>',
 t(47,15,'06 / GITHUB ACTIVITY',15,'#f6e4bd',700,'letter-spacing="2"'),
 '<rect x="24" y="26" width="956" height="271" rx="17" fill="url(#panel)" stroke="#c69a50" stroke-width="1.3"/>',
 f'<g clip-path="url(#p)"><image href="{tex}" x="24" y="26" width="956" height="271" preserveAspectRatio="xMidYMid slice" opacity=".30"/></g>',
 '<rect x="28" y="30" width="948" height="263" rx="14" fill="none" stroke="#9e742f" opacity=".62" class="shine"/>',
 t(47,55,'CONTRIBUTION ATLAS / PUBLIC ACTIVITY',11,'#e2c18a',700,'letter-spacing="1.5"'),
 t(957,55,last.strftime('%d %b %Y').upper()+' · GITHUB DATA',10,'#c4b79e',400,'text-anchor="end"'),
 t(47,100,total,43,'#f5dba1',700),t(47+len(str(total))*25+13,98,'contributions',15),t(417,85,active,27,'#ecd2a0',700),
 t(417,101,'active days',12),t(530,85,streak,27,'#ecd2a0',700),t(530,101,'day streak',12),
 '<path d="M623 66V275" stroke="#a08352" stroke-width=".7" opacity=".6"/>',
 t(650,79,f'{mon}: {recent} CONTRIBUTIONS' + (f'  ·  {repos} REPOS' if repos is not None else ''),12,'#e8cc94',700),
 t(650,102,'MONTHLY CONTRIBUTIONS',12,'#e8cc94',700,'letter-spacing=".5"')]
 # Dark marble slab with dimensional gold seam. One cell per calendar day, same scale across all dates.
 # Render frontmost last so pillar sides are not hidden by back tiles.
 out.extend([poly([(43,203),(529,180),(600,218),(111,245)],'#141512','#866238'),poly([(43,203),(111,245),(111,261),(43,220)],'#564326','#9d783b'),poly([(111,245),(600,218),(600,234),(111,261)],'url(#gold)','#9d783b'),poly([(43,203),(529,180),(600,218),(111,245)],'#0b0b0b','#a77d40')])
 a=date.fromisoformat(keys[0]); offset=(a.weekday()+1)%7; maxn=max(days.values(),default=1) or 1
 entries=[]
 for k,(d,n) in enumerate(days.items()):
  w,dy=divmod(k+offset,7);x=63+w*8.75+dy*6.1;y=203-w*.45+dy*4.9;entries.append((y,w,dy,x,n,d))
 for y,w,dy,x,n,d in sorted(entries):
  h=n/maxn*70
  b=[(x,y),(x+8.0,y-.38),(x+13.5,y+3.7),(x+5.5,y+4.08)]
  top=[(xx,yy-h) for xx,yy in b]
  if n:
   out.append(f'<g class="pillar" style="animation-delay:{(w%7)*.08:.2f}s"><title>{d}: {n} contributions</title>'+poly([top[1],top[2],b[2],b[1]],'#6f4e26','#98703b')+poly([top[2],top[3],b[3],b[2]],'url(#face)','#ad8850')+poly(top,'#e5b86d','#f4d7a1')+'</g>')
  else:out.append(poly(b,'#2b2d2b','#080908'))
 maximum=max([n for _,n in months]+[1])
 out.append('<path d="M651 220H960" stroke="#9b7b4b" stroke-width=".8"/>')
 for j,(m,n) in enumerate(months):
  x=657+25.3*j; h=max(1,n/maximum*95)
  out.append(f'<rect class="bar" style="animation-delay:{j*.09:.2f}s" x="{x:.2f}" y="{220-h:.2f}" width="12" height="{h:.2f}" rx="1.5" fill="'+('url(#gold)' if n else '#3d3e39')+'"/>')
  if n:out.append(t(x+6,217-h,n,10,'#ead8b6',500,'text-anchor="middle"'))
  out.append(t(x+6,234,date.fromisoformat(m+'-01').strftime('%b')[0],10,'#cbbb9e',400,'text-anchor="middle"'))
 out += [t(47,280,'Daily pillar heights follow verified public contribution counts',11,'#ddc9a7'),t(650,254,'Rolling public calendar · scheduled refresh',11),t(650,277,'View current activity and exact counts ↗',12,'#efd49b',700),'</svg>']
 return ''.join(out)
def main():
 p=argparse.ArgumentParser();p.add_argument('--html',type=Path);p.add_argument('--out',type=Path,default=Path('assets/obsidian-gold'));p.add_argument('--texture',type=Path);p.add_argument('--repos',type=int);args=p.parse_args()
 days=parse(args.html.read_text() if args.html else fetch(URL).decode())
 repos=args.repos if args.repos is not None else repo_count()
 # Never display stale or guessed repo counts; omit the optional figure if API is unavailable.
 args.out.mkdir(parents=True,exist_ok=True)
 texture=(args.texture or args.out/'atlas-rock.jpg').read_bytes()
 (args.out/'06-github-activity.svg').write_text(svg(days,repos,texture))
 info={'source':URL,'through':max(days),'total':sum(days.values()),'public_repositories':repos,'daily_counts':days}
 (args.out/'contribution-snapshot.json').write_text(json.dumps(info,indent=2)+'\n')
 print('Verified',len(days),'days;',sum(days.values()),'public contributions through',max(days))
if __name__=='__main__':main()
