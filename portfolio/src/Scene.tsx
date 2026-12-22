import {useEffect,useRef,useState} from 'react';
import * as T from 'three';
export type Day={date:string,count:number};
type Kind='hero'|'workstation'|'brain'|'earth'|'journey'|'city';
const EMPTY:Day[]=[];
const colors=['#3b82f6','#8b5cf6','#22d3ee','#34d399','#f472b6','#fb923c','#fbbf24'];
function mesh(g:T.BufferGeometry,color:string,metal=.38){return new T.Mesh(g,new T.MeshStandardMaterial({color,metalness:metal,roughness:.27}));}
function ring(radius:number,tube:number,c:string){return mesh(new T.TorusGeometry(radius,tube,10,96),c,.68)}
function build(kind:Kind,days:Day[]){
 const group=new T.Group();const animated:T.Object3D[]=[];const hit:T.Mesh[]=[];
 if(kind==='hero'){
  [2,2.38,2.8].forEach((v,i)=>{const r=ring(v,.028,colors[i]);r.rotation.set(.6+i*.38,.3+i*.54,i*.8);group.add(r);animated.push(r)});
  const ico=new T.IcosahedronGeometry(.23,0),oct=new T.OctahedronGeometry(.27,0),box=new T.BoxGeometry(.4,.4,.4);
  const nodes:T.Vector3[]=[];
  for(let i=0;i<30;i++){const phi=i*2.399963;const y=1-2*(i+.5)/30;const radius=2.7;const p=new T.Vector3(Math.sqrt(1-y*y)*Math.cos(phi)*radius,y*radius,Math.sqrt(1-y*y)*Math.sin(phi)*radius);nodes.push(p);const n=mesh(new T.SphereGeometry(.034,8,8),colors[i%colors.length],.1);n.position.copy(p);group.add(n)}
  const lines:number[]=[];nodes.forEach((p,i)=>nodes.forEach((q,j)=>{if(i<j&&p.distanceTo(q)<1.65)lines.push(p.x,p.y,p.z,q.x,q.y,q.z)}));
  const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(lines,3));group.add(new T.LineSegments(geom,new T.LineBasicMaterial({color:'#8b5cf6',transparent:true,opacity:.28})));
  [ico,oct,box,ico,oct].forEach((g,i)=>{const o=mesh(g,colors[i],.72);o.position.set(Math.cos(i*1.25)*3.05,Math.sin(i*1.25)*2.45,.3*Math.sin(i*2));group.add(o);animated.push(o)});
 }else if(kind==='workstation'){
  const base=mesh(new T.BoxGeometry(2.9,.13,1.7),'#6b7f9e');base.position.set(0,-.7,.4);group.add(base);const screen=mesh(new T.BoxGeometry(2.7,1.7,.1),'#253449');screen.position.set(0,.15,-.36);group.add(screen);const panel=mesh(new T.BoxGeometry(2.48,1.46,.025),'#0b1f38',.03);panel.position.set(0,.15,-.295);group.add(panel);
  for(let i=0;i<8;i++){const line=mesh(new T.BoxGeometry(1.2-(i%4)*.2,.045,.025),colors[i%7]);line.position.set(-.4+(i%3)*.16,.7-i*.16,-.27);group.add(line)}
  for(let i=0;i<4;i++)for(let j=0;j<10;j++){const key=mesh(new T.BoxGeometry(.19,.018,.13),'#314664');key.position.set(-.95+j*.21,-.625,.05+i*.16);group.add(key)}
 }else if(kind==='brain'||kind==='earth'){
  const s=mesh(new T.IcosahedronGeometry(1.55,2),kind==='brain'?'#6028c9':'#1850b5',.45);group.add(s);
  const wire=new T.LineSegments(new T.WireframeGeometry(s.geometry),new T.LineBasicMaterial({color:kind==='brain'?'#f472b6':'#6be6ff',transparent:true,opacity:.52}));group.add(wire);animated.push(s,wire);
  if(kind==='brain')for(let i=0;i<35;i++){const a=i*2.399963,y=1-2*(i+.5)/35;const o=mesh(new T.SphereGeometry(.056,8,8),colors[i%3]);o.position.set(Math.sqrt(1-y*y)*Math.cos(a)*1.6,y*1.6,Math.sqrt(1-y*y)*Math.sin(a)*1.6);group.add(o)}
  if(kind==='earth'){const p=mesh(new T.SphereGeometry(.14,16,16),'#fbbf24');const lat=20*Math.PI/180,lon=78*Math.PI/180;p.position.set(1.59*Math.cos(lat)*Math.sin(lon),1.59*Math.sin(lat),1.59*Math.cos(lat)*Math.cos(lon));group.add(p);const r=ring(1.63,.025,'#34d399');r.rotation.x=Math.PI/2;group.add(r)}
 }else if(kind==='journey'){
  for(let i=0;i<7;i++){const o=mesh(new T.BoxGeometry(.8,.18,.8),colors[i]);o.position.set(-2.7+i*.9,Math.sin(i*.6)*.4,Math.cos(i*.8)*.42);group.add(o);const j=mesh(new T.IcosahedronGeometry(.22,0),colors[i]);j.position.copy(o.position).add(new T.Vector3(0,.36,0));group.add(j);animated.push(j)}
  const points=Array.from({length:7},(_,i)=>new T.Vector3(-2.7+i*.9,Math.sin(i*.6)*.4,Math.cos(i*.8)*.42));group.add(new T.Line(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color:'#75b8ff'})));
 }else{
  const floor=mesh(new T.BoxGeometry(11.4,.08,2.1),'#35476c',.2);floor.position.y=-.1;group.add(floor);
  const max=Math.max(1,...days.map(d=>d.count));days.forEach((d,i)=>{const h=.05+2*Math.sqrt(d.count/max);const b=mesh(new T.BoxGeometry(.16,h,.22),d.count===0?'#34455f':d.count/max>.65?'#34d399':d.count/max>.25?'#22d3ee':'#705de3',.45);b.position.set((Math.floor(i/7)-(Math.ceil(days.length/7)-1)/2)*.21,h/2,(i%7-3)*.28);b.userData.day=d;group.add(b);hit.push(b)});
 }
 return {group,animated,hit};
}
export default function Scene({kind,days=EMPTY,onDay,reset=0}: {kind:Kind;days?:Day[];onDay?:(d:Day)=>void;reset?:number}){
 const host=useRef<HTMLDivElement>(null);const [fallback,setFallback]=useState(false);const dayHandler=useRef(onDay);dayHandler.current=onDay;
 useEffect(()=>{const el=host.current;if(!el)return;let renderer:T.WebGLRenderer;try{renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})}catch{setFallback(true);return}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setClearColor(0x000000,0);renderer.domElement.setAttribute('aria-hidden','true');const lost=(e:Event)=>{e.preventDefault();setFallback(true)};renderer.domElement.addEventListener('webglcontextlost',lost);el.appendChild(renderer.domElement);
 const scene=new T.Scene();const camera=new T.PerspectiveCamera(kind==='city'?43:42,1,.1,100);camera.position.set(kind==='city'?7:0,kind==='city'?7:kind==='workstation'?2:0,kind==='city'?13:kind==='journey'?9:kind==='hero'?9.4:6.4);camera.lookAt(0,0,0);
 const ambient=new T.AmbientLight('#cad5ff',1.5);scene.add(ambient);const key=new T.DirectionalLight('#a6d8ff',3);key.position.set(-4,6,5);scene.add(key);const rim=new T.DirectionalLight('#de80ff',2);rim.position.set(5,-2,3);scene.add(rim);
 const {group,animated,hit}=build(kind,days);scene.add(group);
 const resize=()=>{const w=Math.max(1,el.clientWidth),h=Math.max(1,el.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;if(kind==='city')camera.zoom=Math.min(2.45,camera.aspect*.85);camera.updateProjectionMatrix();renderer.render(scene,camera)};
 const ro=new ResizeObserver(resize);ro.observe(el);resize();
 const mq=matchMedia('(prefers-reduced-motion: reduce)');let visible=true,raf=0,last=0,px=0,py=0,drag=false,prev=0,angle=0;const ray=new T.Raycaster(),mouse=new T.Vector2();
 const move=(e:PointerEvent)=>{const b=el.getBoundingClientRect();px=((e.clientX-b.left)/b.width-.5)*2;py=((e.clientY-b.top)/b.height-.5)*2;if(kind==='city'){if(drag){angle+=(e.clientX-prev)*.007;prev=e.clientX}else{mouse.set(px,-py);ray.setFromCamera(mouse,camera);const h=ray.intersectObjects(hit)[0];if(h?.object.userData.day)dayHandler.current?.(h.object.userData.day as Day)}}};
 const down=(e:PointerEvent)=>{if(kind==='city'){drag=true;prev=e.clientX;el.setPointerCapture(e.pointerId)}};const up=()=>{drag=false};
 const leave=()=>{px=0;py=0;drag=false};el.addEventListener('pointermove',move);el.addEventListener('pointerdown',down);el.addEventListener('pointerup',up);el.addEventListener('pointerleave',leave);
 const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting});io.observe(el);
 const draw=(ms:number)=>{raf=requestAnimationFrame(draw);if(!visible||ms-last<33)return;last=ms;const t=ms*.001,reduce=mq.matches;if(kind==='city'){group.rotation.y=angle}else if(!reduce){group.rotation.y+=(px*.4-group.rotation.y)*.045;group.rotation.x+=(-py*.2-group.rotation.x)*.045;if(kind==='earth')group.rotation.y+=.008;if(kind==='hero'){const scroll=el.getBoundingClientRect().top;camera.position.z=9.4+Math.max(-1,Math.min(1,scroll/700))*.5}animated.forEach((o,i)=>{if(kind==='hero'||kind==='journey'){o.rotation.z+=.003+(i%3)*.002;o.rotation.y+=.004}else if(kind==='brain'){o.rotation.y=t*.35}})}renderer.render(scene,camera)};
 raf=requestAnimationFrame(draw);return()=>{cancelAnimationFrame(raf);io.disconnect();ro.disconnect();el.removeEventListener('pointermove',move);el.removeEventListener('pointerdown',down);el.removeEventListener('pointerup',up);el.removeEventListener('pointerleave',leave);group.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.LineSegments||o instanceof T.Line){o.geometry.dispose();const mats=Array.isArray(o.material)?o.material:[o.material];mats.forEach(m=>m.dispose())}});renderer.domElement.removeEventListener('webglcontextlost',lost);renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()};
 },[kind,days,reset]);
 return <div ref={host} className={'scene scene-'+kind} aria-hidden="true">{fallback&&(kind==='city'?<div className="city-fallback">{days.map(d=><i key={d.date} title={d.date+': '+d.count} style={{background:d.count===0?'#29334d':d.count>6?'#34d399':d.count>2?'#22d3ee':'#8b5cf6'}}/>)}</div>:<div className="scene-fallback"><span/><span/><span/></div>)}</div>;
}
