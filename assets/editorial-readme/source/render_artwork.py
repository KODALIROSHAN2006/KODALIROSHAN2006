"""Editorial README artwork. No generative modification of the profile photo.
3D mesh projection and diffuse/specular sphere shading use actual 3D coordinates.
Laptop rendered separately in Blender; original transparent application frames
are projected onto its screen, not redrawn. Run from repository root."""
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageOps
import numpy as np, math, json, pathlib, subprocess, os, random, io
from pathlib import Path
from functools import lru_cache
from html import escape
ROOT=Path('assets/editorial-readme')
IV='#FAF7F0'; BL='#1234E8'; OR='#FF5100'; BK='#101010'; GREY='#707780'
F='/usr/share/fonts/truetype/artifacts/inter/Inter_{}{}.ttf'
@lru_cache(None)
def font(size,bold=True):
 return ImageFont.truetype(F.format('700' if bold else '400','Bold' if bold else 'Regular'),size)
def rgb(c): return tuple(bytes.fromhex(c.lstrip('#')))
def drawtext(d,xy,txt,size=24,col=BK,bold=True,anchor=None):d.text(xy,txt,font=font(size,bold),fill=col,anchor=anchor)
def bg(size,color=IV):return Image.new('RGB',size,color)
def rgba(im):return im.convert('RGBA')
def shadow(im,box,blur=13,opacity=80):
 l=Image.new('RGBA',im.size);d=ImageDraw.Draw(l);d.ellipse(box,fill=(40,36,46,opacity));im.paste(l.filter(ImageFilter.GaussianBlur(blur)),(0,0),l.filter(ImageFilter.GaussianBlur(blur)))
def save(im,name):im.save(ROOT/name,optimize=True)
def gif(frames,name,ms=100,colors=160):
 # Adaptive frame palette preserves full-colour media; optimize repeated frame areas.
 fs=[x.convert('RGB').quantize(colors=colors,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE) for x in frames]
 fs[0].save(ROOT/name,save_all=True,append_images=fs[1:],duration=ms,loop=0,optimize=True,disposal=1)
# Portrait cutout: manually marked boundary, GrabCut refinement only, untouched source pixels inside the alpha mask.
p=Image.open('assets/portrait/github-avatar.jpg').convert('RGB')
p.save(ROOT/'hero/portrait-original.png')
points=[(0,408),(20,389),(53,360),(79,342),(105,321),(141,301),(153,295),(145,280),(136,255),(123,257),(113,240),(112,216),(119,198),(110,184),(102,162),(97,144),(103,122),(101,107),(112,89),(130,72),(149,60),(174,44),(198,31),(217,27),(240,33),(257,31),(277,35),(298,45),(313,62),(331,74),(342,93),(346,118),(343,141),(336,162),(329,180),(329,193),(320,218),(310,245),(309,270),(313,284),(346,289),(383,297),(422,306),(460,318),(460,460),(0,460)]
mask=Image.new('L',p.size);ImageDraw.Draw(mask).polygon(points,fill=255)
try:
 import cv2
 a=np.array(mask);k=np.ones((17,17),np.uint8);inside=cv2.erode(a,k);outside=cv2.dilate(a,k);m=np.where(a>0,3,2).astype(np.uint8);m[inside==255]=1;m[outside==0]=0
 cv2.grabCut(np.asarray(p)[:,:,::-1].copy(),m,None,np.zeros((1,65),np.float64),np.zeros((1,65),np.float64),5,cv2.GC_INIT_WITH_MASK)
 alpha=Image.fromarray(np.where((m==1)|(m==3),255,0).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.65))
except Exception: alpha=mask.filter(ImageFilter.GaussianBlur(.65))
tear=Image.new('L',p.size,255);ImageDraw.Draw(tear).polygon([(0,443),(25,448),(60,439),(90,453),(116,442),(145,452),(172,447),(203,457),(235,448),(268,456),(296,443),(329,454),(361,440),(398,454),(430,444),(459,449),(460,460),(0,460)],fill=0)
from PIL import ImageChops
alpha=ImageChops.multiply(alpha,tear.filter(ImageFilter.GaussianBlur(.35)))
cut=p.convert('RGBA');cut.putalpha(alpha);cut.save(ROOT/'hero/portrait-cutout.png')
# Shaded sphere (orthographic ray-sphere intersection, diffuse and specular lighting).
@lru_cache(512)
def sphere(r,color,metal=False):
 n=r*2+2;Y,X=np.mgrid[:n,:n];x=(X-r-.5)/r;y=(Y-r-.5)/r;m=x*x+y*y<=1;z=np.sqrt(np.maximum(0,1-x*x-y*y))
 diffuse=np.clip(-.46*x-.55*y+.69*z,0,1)
 spec=np.clip(-.30*x-.44*y+.84*z,0,1)**35
 rim=np.clip(1-z,0,1)**2
 c=np.array(rgb(color),float); shade=(.38+.65*diffuse)[:,:,None];arr=c*shade+spec[:,:,None]*155+rim[:,:,None]*18
 if metal:arr=arr*.7+np.stack([z*50]*3,-1)
 out=np.zeros((n,n,4),np.uint8);out[:,:,:3]=np.uint8(np.clip(arr,0,255));out[:,:,3]=m*255
 return Image.fromarray(out)
def place(im,part,xy):im.paste(part,(round(xy[0]-part.width/2),round(xy[1]-part.height/2)),part)
# Hero, paper collage. Same actual photo stays stationary; metallic orbit passes behind torso and in front of jacket.
def hero(t):
 im=bg((1100,510));d=ImageDraw.Draw(im)
 d.line((42,43,1058,43),fill='#9B9B91',width=2)
 drawtext(d,(42,21),'PORTFOLIO',17,BL);drawtext(d,(1058,21),'KODALI ROSHAN  /  INDIA',14,BK,True,'ra')
 d.ellipse((43,75,58,90),fill='#22C55E' if math.sin(t)>-.4 else '#79D99B');drawtext(d,(67,73),'Open to internships',19)
 drawtext(d,(38,107),'Kodali',112,BK);drawtext(d,(38,221),'Roshan',112,BL)
 drawtext(d,(44,353),'AI/ML Student & Web Developer',25);drawtext(d,(44,395),'Python · JavaScript · TypeScript',21,BK,False)
 d.line((43,470,563,470),fill='#A0A096',width=2);drawtext(d,(43,478),'BUILDING INTELLIGENT & INTERACTIVE EXPERIENCES',12, GREY)
 # Halftone & torn paper, seeded irregular contour, actual photograph silhouette.
 for y in range(64,316,11):
  for x in range(644,1039,11):
   rr=((x-830)/213)**2+((y-165)/120)**2
   if rr<1:
    r=2.0+2.8*(1-rr);d.ellipse((x-r,y-r,x+r,y+r),fill=OR)
 rng=random.Random(14);poly=[(625,185),(645,157),(680,174),(726,125),(765,144),(800,130),(835,156),(871,118),(909,153),(951,119),(1000,154),(1027,137),(1043,201),(1061,232),(1043,283),(1063,322),(1034,355),(1051,410),(1015,443),(962,433),(923,463),(861,444),(814,475),(759,450),(713,467),(669,444),(621,452),(645,410),(622,358),(647,303),(619,261)]
 sh=Image.new('RGBA',im.size);ImageDraw.Draw(sh).polygon([(x+4,y+8) for x,y in poly],fill=(0,0,0,65));sh=sh.filter(ImageFilter.GaussianBlur(10));im.paste(sh,(0,0),sh);d=ImageDraw.Draw(im);d.polygon(poly,fill=BL)
 for i in range(1600):
  x=rng.randint(627,1053);y=rng.randint(137,465)
  if im.getpixel((x,y))==rgb(BL):d.point((x,y),fill=rng.choice(['#1534DB','#2046EF','#1A38D7']))
 # orbit ellipse projected from 3D tilt; front and back halves separated.
 def orb(a):
  x=206*math.cos(a);y=80*math.sin(a);ang=-.39
  return (855+x*math.cos(ang)-y*math.sin(ang),301+x*math.sin(ang)+y*math.cos(ang))
 def ring(lo,hi):
  pts=[orb(a) for a in np.linspace(lo,hi,160)]
  q=ImageDraw.Draw(im);q.line(pts,fill='#3A3E45',width=12,joint='curve');q.line([(x,y-1) for x,y in pts],fill='#B5B7B9',width=8,joint='curve');q.line([(x,y-3) for x,y in pts],fill='#FFFFFF',width=3,joint='curve')
 ball=orb(t);ring(math.pi,2*math.pi)
 if math.sin(t)<0:place(im,sphere(21,OR),(ball[0],ball[1]))
 portrait=cut.resize((390,390),Image.Resampling.LANCZOS)
 a=portrait.getchannel('A');outline=a.filter(ImageFilter.MaxFilter(9));white=Image.new('RGBA',portrait.size,IV);white.putalpha(outline)
 im.paste(white,(666,77),white);im.paste(portrait,(666,77),portrait)
 ring(0,math.pi)
 if math.sin(t)>=0:place(im,sphere(21,OR),(ball[0],ball[1]))
 return im
hf=[hero(t) for t in np.linspace(0,2*math.pi,32,endpoint=False)]
save(hf[4],'hero/hero-static.png');gif(hf,'hero/hero-animated.gif',105,224)
# Intro underline, animated as a restrained marker.
def underline(i):
 im=bg((1000,16));d=ImageDraw.Draw(im);d.line((0,7,1000,7),fill='#BDBDB2',width=1)
 x=20+int(200*(.5+.5*math.sin(i*math.tau/24)));d.rounded_rectangle((x,4,x+200,11),radius=3,fill=BL);d.rounded_rectangle((x+186,4,x+210,11),radius=3,fill=OR);return im
gif([underline(i) for i in range(24)],'overview/underline.gif',90,32)
# 3D lattice: rotate vertices, depth sort struts and shaded nodes; shading is computed from sphere geometry.
def rotate(v,a,b=.37):
 R=np.array([[math.cos(a),0,math.sin(a)],[0,1,0],[-math.sin(a),0,math.cos(a)]])
 S=np.array([[1,0,0],[0,math.cos(b),-math.sin(b)],[0,math.sin(b),math.cos(b)]])
 return np.asarray(v)@R.T@S.T
def neural(t):
 im=bg((520,330));shadow(im,(87,244,443,300),17,65)
 v=np.array([(x,y,z) for x in [-1,0,1] for y in [-1,0,1] for z in [-1,0,1] if abs(x)+abs(y)+abs(z) in (2,3)],float)
 r=rotate(v,t);r*=1.06
 def proj(q):return (260+q[0]*78,135-q[1]*78)
 objects=[]
 for i in range(len(v)):
  for j in range(i):
   if .90<np.linalg.norm(v[i]-v[j])<1.5:objects.append(((r[i,2]+r[j,2])/2,'s',i,j))
  objects.append((r[i,2],'n',i,i))
 d=ImageDraw.Draw(im)
 for depth,kind,i,j in sorted(objects):
  x,y=proj(r[i]);rad=max(10,round(17+2.2*depth))
  if kind=='s':
   xx,yy=proj(r[j]);pulse=(math.sin(t*2+i*.5+j*.2)>.83);col='#B979FC' if pulse else '#7A29CF';d.line((x,y,xx,yy),fill='#482080',width=10);d.line((x,y-2,xx,yy-2),fill=col,width=6)
  else:place(im,sphere(rad,'#8338EC'),(x,y))
 return im
# 3D projected prism surfaces, side/front light and real depth; styled browser extrusion.
def poly_box(im,center,dim,rot,color,front_marker=None):
 cx,cy=center;w,h,z=dim
 vs=np.array([(x,y,k) for k in (-z/2,z/2) for y in (-h/2,h/2) for x in (-w/2,w/2)])
 vv=rotate(vs,rot,-.13);q=[(cx+x,cy-y) for x,y,_ in vv]
 faces=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
 d=ImageDraw.Draw(im);base=np.array(rgb(color))
 for face in sorted(faces,key=lambda f:sum(vv[i,2] for i in f)):
  n=np.cross(vv[face[1]]-vv[face[0]],vv[face[2]]-vv[face[0]]);n=n/(np.linalg.norm(n)+1e-6)
  # visible nearest surface normal (outward winding faces has mixed sign; depth sort resolves)
  light=.62+.34*abs(n[2])+.12*max(0,n[1]);cl=tuple(np.uint8(np.minimum(255,base*light)))
  d.polygon([q[i] for i in face],fill=cl)
 return q
def perspective_card(im,texture,center,rot,dim):
 # front quad projected 3D; invert to sample texture
 cx,cy=center;w,h=dim;vv=rotate(np.array([[-w/2,h/2,0],[w/2,h/2,0],[w/2,-h/2,0],[-w/2,-h/2,0]]),rot,-.13)
 pts=[(cx+x,cy-y) for x,y,z in vv]
 return project(im,texture,pts)
def project(im,src,points):
 w,h=src.size;target=[(0,0),(w,0),(w,h),(0,h)];A=[];b=[]
 for (x,y),(u,v) in zip(points,target):A.extend([[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]]);b.extend([u,v])
 coeff=np.linalg.solve(np.array(A),np.array(b))
 layer=src.convert('RGBA').transform(im.size,Image.Transform.PERSPECTIVE,coeff,Image.Resampling.BICUBIC)
 im.paste(layer,(0,0),layer);return im
def browser(t,stack=False):
 im=bg((520,330));cy=141+10*math.sin(t);roll=.22+.23*math.sin(t);shadow(im,(92,249,449,292),15,65)
 def render(x,y,scale,back=False):
  w=300*scale;h=195*scale
  poly_box(im,(x+7,y+6),(w,h,24),roll,'#006CB5')
  tex=Image.new('RGBA',(300,195));d=ImageDraw.Draw(tex)
  d.rounded_rectangle((1,1,298,193),radius=23,fill='#ABF3F9' if not back else '#168DFF');d.rounded_rectangle((1,1,298,56),radius=23,fill='#00A4F1');d.rectangle((1,35,298,55),fill='#00A4F1')
  for j,col in enumerate(['#FF4D37','#FFD000','#22C55E']):place(tex,sphere(9,col),(23+j*23,29))
  if stack:
   d.rounded_rectangle((44,79,257,174),radius=12,fill='#E5F5FF');d.polygon([(52,164),(124,105),(160,138),(190,106),(250,164)],fill='#1677DF');place(tex,sphere(11,'#FFD000'),(222,99))
  else:
   for off,c in [(4,'#005A9B'),(0,'#007AC4')]:d.line([(105+off,87+off),(69+off,120+off),(105+off,153+off)],fill=c,width=14,joint='curve');d.line([(190+off,87+off),(226+off,120+off),(190+off,153+off)],fill=c,width=14,joint='curve');d.line([(165+off,83+off),(131+off,155+off)],fill=c,width=14)
  perspective_card(im,tex,(x,y),roll,(w,h))
 if stack:render(228,cy-20,1.0,True);render(283+8*math.sin(t),cy+18,.82)
 else:render(260,cy,1.12)
 return im
def chart(t):
 im=bg((520,330));shadow(im,(87,260,445,305),18,70)
 for i,(x,h) in enumerate([(130,80),(242,135),(352,205)]):
  a=.93+.07*math.sin(t-i*.6);hh=h*a
  poly_box(im,(x,265-hh/2),(84,hh,65),-.38,'#8338EC')
 return im
for name,fn in [('interests/neural-network',neural),('interests/web-development',browser),('exploring/ai-ml',chart),('exploring/web-development',lambda t:browser(t,True))]:
 fs=[fn(t) for t in np.linspace(0,math.tau,24,endpoint=False)]
 save(fs[4],name+'.png');gif(fs,name+'.gif',100,128)
# Technology rows, brand marks extracted from the already-credited glyph set.
brand=json.load(open('assets/icons/brand-glyphs.json'))
icons={}
import tempfile
for k in ['python','javascript','typescript','html5','css','threedotjs','vite','git','github','pytorch','react','fastapi','postgresql','docker']:
 b=brand[k];glyph=b['glyph'];color=b['fill']
 if k=='css':color='#1572B6' # CSS mark from existing logo assets, blue editorial treatment.
 if k=='docker':color='#2496ED'
 if k=='python':
  glyph='<defs><clipPath id="lower"><path d="M0 13H24V24H0Z"/></clipPath></defs>'+glyph+'<g clip-path="url(#lower)" fill="#FFD343">'+glyph+'</g>'
 if k=='postgresql':
  glyph='<path fill="#1762B1" d="M3 5h18v14c0 3-4 5-9 5s-9-2-9-5z"/><ellipse cx="12" cy="5" rx="9" ry="5" fill="#41A5F5"/><path d="M3 12c0 3 4 5 9 5s9-2 9-5M3 17c0 3 4 5 9 5s9-2 9-5" stroke="#D8EEFF" stroke-width="1" fill="none"/>'
 sg=f'<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24"><g fill="{color}">{glyph}</g></svg>'
 tmp=Path('/tmp/editorial-'+k+'.svg');tmp.write_text(sg)
 subprocess.run(['inkscape',str(tmp),'--export-type=png','--export-filename=/tmp/editorial-'+k+'.png'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
 icons[k]=Image.open('/tmp/editorial-'+k+'.png').convert('RGBA')
cats=[('01  LANGUAGES',[('python','Python'),('javascript','JavaScript'),('typescript','TypeScript')]),('02  WEB',[('html5','HTML5'),('css','CSS3'),('threedotjs','Three.js'),('vite','Vite')]),('03  TOOLS',[('git','Git'),('github','GitHub')]),('04  EXPLORING',[('pytorch','PyTorch'),('react','React'),('fastapi','FastAPI'),('postgresql','SQL'),('docker','Docker')])]
def toolkit(t):
 im=bg((1100,336));d=ImageDraw.Draw(im)
 for y,(le,items) in enumerate(cats):
  ypos=42+y*84;d.line((25,y*84+83,1075,y*84+83),fill='#B1B0A6',width=1);drawtext(d,(32,ypos),le,19,BL,True,'lm');d.line((224,ypos-25,224,ypos+25),fill='#A1A1A0',width=1)
  for i,(k,title) in enumerate(items):
   x=248+i*int(816/len(items));j=3*math.sin(t-i*.7-y*.4);ico=icons[k].resize((43,43),Image.Resampling.LANCZOS);shadow(im,(x+2,ypos+18,x+41,ypos+28),5,55);im.paste(ico,(x,round(ypos-23+j)),ico);drawtext(d,(x+49,ypos),title,18,BK,True,'lm')
 return im
fs=[toolkit(t) for t in np.linspace(0,math.tau,16,endpoint=False)];save(fs[0],'toolkit/toolkit.png');gif(fs,'toolkit/toolkit.gif',125,160)
# Timeline rail and footer contact accents; actual text/links remain native Markdown.
def rail(t):
 im=bg((1100,28));d=ImageDraw.Draw(im);d.line((30,14,1070,14),fill='#C5C4BB',width=2)
 for k,x in enumerate([40,550,1060]):
  c=['#8338EC',BL,OR][k];d.ellipse((x-7,7,x+7,21),fill=c)
  if int(t*3/math.tau)%3==k:d.ellipse((x-12,2,x+12,26),outline=c,width=2)
 return im
gif([rail(t) for t in np.linspace(0,math.tau,18,endpoint=False)],'leadership/timeline.gif',110,64)
def footer(t):
 im=bg((1100,153),OR);d=ImageDraw.Draw(im);drawtext(d,(40,20),"LET’S CONNECT",37,'#FFFFFF');drawtext(d,(42,93),"Veni. Vidi. Vici.",25,'#FFFFFF',False)
 for i in range(4):
  x=930+i*34;dy=6*math.sin(t-i*.4);d.line((x,98+dy,x+20,78+dy),fill='#FFFFFF',width=3);d.line((x+20,78+dy,x+20,96+dy),fill='#FFFFFF',width=3);d.line((x+20,78+dy,x+2,78+dy),fill='#FFFFFF',width=3)
 return im
gif([footer(t) for t in np.linspace(0,math.tau,16,endpoint=False)],'contact/footer.gif',100,64)
for name,label,icon in [('portfolio','Portfolio','↗'),('linkedin','LinkedIn','in'),('email','Email','@'),('github','GitHub','↗')]:
 im=bg((250,64),OR);d=ImageDraw.Draw(im);d.rounded_rectangle((3,3,247,61),radius=5,outline='#fff7db',width=2);drawtext(d,(16,32),icon,23,'#FFFFFF',True,'lm');drawtext(d,(125,32),label,23,'#FFFFFF',True,'mm');drawtext(d,(230,32),'↗',17,'#FFFFFF',True,'rm');save(im,'contact/'+name+'.png')
print('Portrait, hero, 3D interest/learning panels, toolkit, leadership and contact assets generated.')
