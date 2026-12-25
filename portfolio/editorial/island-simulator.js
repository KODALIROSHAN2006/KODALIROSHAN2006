/* Exact, unmodified v1.0 repository renders. Only sample slider values are
   painted over their original meter pixels when the viewer changes them.
   No Windows executable, system permissions, audio or live provider calls. */
export const captureRevision='38d86b0421db5943be64c8fcd62590ffaa15b9c2';
const base='https://raw.githubusercontent.com/KODALIROSHAN2006/Dynamic_Island/'+captureRevision+'/docs/images/current-v1.0/';
const captures={
 Music:['music-falling-stars.gif',597,393],Bluetooth:['Headset.png',480,96],
 Timer:['Timer-Current.gif',252,72],Charging:['Charging-Current.png',375,63],
 Volume:['Volume.png',381,57],Brightness:['Brightness.png',381,57],
 Weather:['Weather.png',528,326],Privacy:['privacy.gif',224,74],
 'AI Assistant':['AiSearch.png',624,218]
};
const alternate={Bluetooth:['Disconnected.png',486,102],Charging:['Idle.png',189,54],'AI Assistant':['AiSettings.png',543,378]};
export const featureNames=Object.keys(captures);
export const originalAsset=(title)=>base+(captures[title]?.[0]||'Idle.png');
export const originalSource=base;
export function mountIslandDemo(host,item,{compact=false}={}){
 if(!host||!captures[item.title])return ()=>{};
 const feature=item.title,primary=captures[feature];
 host.replaceChildren();host.classList.add('island-simulator');host.classList.toggle('island-compact',compact);
 const stage=document.createElement('div');stage.className='island-stage';
 const image=document.createElement('img');image.className='island-original';image.alt=feature+' — original v1.0 app render';image.decoding='async';image.draggable=false;image.dataset.feature=feature;
 const controls=document.createElement('div');controls.className='island-actions';
 const status=document.createElement('p');status.className='island-demo-note';status.setAttribute('aria-live','polite');
 stage.append(image);host.append(stage);if(!compact)host.append(controls,status);
 let switched=false,cycle=null,disposed=false,canvas=null;
 function show(asset,{replay=false}={}){
  if(disposed)return;
  image.hidden=false;if(canvas)canvas.hidden=true;
  image.width=asset[1];image.height=asset[2];
  image.style.setProperty('--native-width',asset[1]+'px');
  image.src=base+asset[0]+(replay?'?replay='+Date.now():'');
  image.classList.remove('island-pop-in');void image.offsetWidth;image.classList.add('island-pop-in');
  if(!compact)status.textContent=asset[0].endsWith('.gif')?'Original app-rendered animation · Demo data':'Original app-rendered screenshot · Demo data';
 }
 function button(label,fn){if(compact)return null;const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);controls.append(b);return b;}
 show(primary);
 image.addEventListener('error',()=>{if(disposed)return;if(!image.dataset.fallback){image.dataset.fallback='1';image.src=item.src;image.alt=feature+' — archived app artwork';if(!compact)status.textContent='Original capture unavailable; showing archived app artwork.';}});
 if(primary[0].endsWith('.gif')){
  button('Replay original animation',()=>show(primary,{replay:true}));
 }else if(alternate[feature]){
  const [a,b]=feature==='Bluetooth'?['Disconnect','Connect']:feature==='Charging'?['Unplug','Plug in']:['AI providers','AI Assistant'];
  const toggle=button(a,()=>{switched=!switched;show(switched?alternate[feature]:primary);toggle.textContent=switched?b:a;});
  if(compact&&feature!=='AI Assistant'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
   cycle=setInterval(()=>{if(!document.hidden&&host.isConnected){switched=!switched;show(switched?alternate[feature]:primary);}},3200);
  }
 }else if(feature==='Volume'||feature==='Brightness'){
  const initial=feature==='Volume'?46:64;
  // The initial state is the original image. On adjustment, only the meter
  // and number are changed, in the location and colours sampled from it.
  canvas=document.createElement('canvas');canvas.width=381;canvas.height=57;canvas.className='island-original island-meter-variation';canvas.hidden=true;canvas.setAttribute('aria-label',feature+' sample popup');canvas.style.setProperty('--native-width','381px');stage.append(canvas);
  const render=(value)=>{
   if(!image.complete||!image.naturalWidth||image.dataset.fallback||disposed)return;
   if(value===initial){image.hidden=false;canvas.hidden=true;return;}
   const ctx=canvas.getContext('2d');ctx.clearRect(0,0,381,57);ctx.drawImage(image,0,0,381,57);
   ctx.fillStyle='#000';ctx.fillRect(70,22,214,14);ctx.fillRect(298,13,58,32);
   ctx.fillStyle='#29292c';ctx.beginPath();ctx.roundRect(73.5,24,207,9,4.5);ctx.fill();
   if(value){ctx.fillStyle='#0a84ff';ctx.beginPath();ctx.roundRect(73.5,24,207*value/100,9,Math.min(4.5,207*value/200));ctx.fill();}
   ctx.fillStyle='#fff';ctx.font='18px Segoe UI, Arial, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(value+'%',327,31);
   image.hidden=true;canvas.hidden=false;if(!compact)status.textContent='Sample '+feature.toLowerCase()+' '+value+'% · Only meter value varies from original capture';
  };
  if(!compact){const label=document.createElement('label');label.textContent='Sample '+feature.toLowerCase();const slider=document.createElement('input');slider.type='range';slider.min='0';slider.max='100';slider.value=initial;slider.setAttribute('aria-label',feature);slider.addEventListener('input',()=>render(Number(slider.value)));image.addEventListener('load',()=>render(Number(slider.value)));label.append(slider);controls.append(label);button('Original value',()=>{slider.value=initial;render(initial);status.textContent='Original app-rendered screenshot · Demo data';});}
  else if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){let phase=0;cycle=setInterval(()=>{if(!document.hidden&&host.isConnected)render([initial,72,35,88][++phase%4]);},1800);}
 }else{
  button('Replay popup',()=>show(primary,{replay:true}));
 }
 return ()=>{disposed=true;clearInterval(cycle);host.replaceChildren()};
}
