"""Composite original app media onto the projected display of a Blender laptop.
Call with laptop render, its screen-corners JSON, media directory and wallpaper."""
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import math,numpy as np,json,sys
from pathlib import Path
R=Path('assets/editorial-readme/project');base=Image.open(sys.argv[1]).convert('RGB');points=json.load(open(sys.argv[2]));MEDIA=Path(sys.argv[3]);wall=Image.open(sys.argv[4]).convert('RGBA')
F='/usr/share/fonts/truetype/artifacts/inter/Inter_{}{}.ttf'
def font(s,bold=True):return ImageFont.truetype(F.format('700' if bold else '400','Bold' if bold else 'Regular'),s)
def project(src,canvas,pts):
 w,h=src.size;A=[];b=[]
 for (x,y),(u,v) in zip(pts,[(0,0),(w,0),(w,h),(0,h)]):A.extend([[x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]]);b.extend([u,v])
 coeff=np.linalg.solve(np.array(A),np.array(b))
 layer=src.convert('RGBA').transform(canvas.size,Image.Transform.PERSPECTIVE,coeff,Image.Resampling.BICUBIC);canvas.paste(layer,(0,0),layer)
def source(name,idx=0):
 a=Image.open(MEDIA/name);a.seek(min(idx,getattr(a,'n_frames',1)-1));return a.convert('RGBA')
def frame(name,idx,label):
 screen=wall.copy();pop=source(name,idx)
 if 'music' in name:target=(900,550)
 elif name=='Idle.png':target=(370,100)
 elif 'Timer' in name:target=(680,160)
 else:target=(790,180)
 pop.thumbnail(target,Image.Resampling.LANCZOS)
 # preserve exact artwork proportions, but upscale small source for the 1280x720 illustrative screen
 scale=min(target[0]/pop.width,target[1]/pop.height)
 pop=pop.resize((round(pop.width*scale),round(pop.height*scale)),Image.Resampling.LANCZOS)
 x=(screen.width-pop.width)//2;y=62 if 'music' in name else 115
 screen.alpha_composite(pop,(x,y))
 laptop=base.copy();project(screen,laptop,points)
 # Product panel, cobalt matching approved portrait palette; soften only backdrop edges.
 W,H=1100,480
 Y,X=np.mgrid[:H,:W];a=np.array([11,40,208]);b=np.array([21,41,143]);v=(Y/H*.30+X/W*.70);im=Image.fromarray(np.uint8(a*(1-v[:,:,None])+b*v[:,:,None]))
 dest=laptop.resize((686,494),Image.Resampling.LANCZOS)
 mask=Image.new('L',dest.size,255);Z=np.array(mask);yy,xx=np.mgrid[:dest.height,:dest.width]
 ed=np.minimum(np.minimum(xx, dest.width-1-xx),np.minimum(yy,dest.height-1-yy));Z=np.uint8(np.clip(ed/39,0,1)*255);mask=Image.fromarray(Z)
 im.paste(dest,(425,-1),mask)
 d=ImageDraw.Draw(im)
 d.text((36,28),'03 / FEATURED WORK',font=font(17),fill='#DDE3FF')
 d.text((33,67),'Dynamic',font=font(64),fill='white')
 d.text((33,136),'Island',font=font(64),fill='white')
 d.text((35,205),'for Windows',font=font(53),fill='white')
 for j,line in enumerate(['Music playback, Bluetooth','notifications and focus timers','in one interactive overlay.']):d.text((38,291+j*27),line,font=font(21,False),fill='#FFFFFF')
 d.text((38,393),'Python · PySide6 · Windows APIs',font=font(17),fill='#E2E7FF')
 d.rounded_rectangle((37,429,341,461),radius=4,fill='#FFFFFF')
 d.text((50,435),label,font=font(14),fill='#1234E8')
 return im
seq=[('Idle.png',0,'01  /  COMPACT ISLAND')]*7
seq += [('music-falling-stars.gif',i,'02  /  MUSIC & LYRICS') for i in range(0,84,5)]
seq += [('Headset.png',0,'03  /  BLUETOOTH DEVICE CONNECTED')]*9
seq += [('Timer-Current.gif',i,'04  /  HOURGLASS COUNTDOWN') for i in range(0,61,4)]
seq += [('Volume.png',0,'05  /  VOLUME CONTROL')]*8
seq += [('Charging-Current.png',0,'06  /  CHARGING STATUS')]*8
seq += [('Idle.png',0,'01  /  COMPACT ISLAND')]*5
frames=[frame(*item) for item in seq]
frames[12].save(R/'laptop-static.png',optimize=True)
# Use adaptive palettes, original colours retained. Frames condensed to keep GIF readable.
p=[im.quantize(colors=224,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE) for im in frames]
p[0].save(R/'dynamic-island-laptop.gif',save_all=True,append_images=p[1:],duration=130,loop=0,optimize=True,disposal=1)
print('Laptop montage:',len(frames),'frames.')
