import { items } from './island-items.js';
import { mountIslandDemo, originalAsset, previewAsset } from './island-simulator.js?v=popup4';

const showcase=document.querySelector('#feature-demo');
const controls=document.querySelector('#feature-controls');
const image=document.querySelector('#feature-image');
const title=document.querySelector('#feature-title');
const description=document.querySelector('#feature-description');
const host=document.querySelector('#feature-simulator');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let modalDispose=()=>{}, activeIndex=0, desiredIndex=0, rotationTimer=0;
let inView=false, current=null, incoming=null, preloader=null, bluetoothPreloader=null;
let generation=0, retiring=new Set();
const durationFor=item=>({Music:3000,Bluetooth:4000,Timer:6100}[item.title]??2000);
const bluetoothDisconnected='assets/app-captures/bluetooth-disconnected.webp';
const FRAME='clamp(250px, 33.6vw, 430px)';
host.style.display='grid';
host.style.gridTemplateColumns='minmax(0,1fr)';
const frameHeight=window.innerWidth<=480?'clamp(190px,72vw,348px)':FRAME;
host.style.minHeight=frameHeight;
host.style.boxSizing='border-box';
host.style.background='#161616';
host.style.border='1px solid #383838';
host.style.borderRadius=window.innerWidth<=480?'13px':'18px';
host.style.overflow='hidden';

const buttons=items.map((item,index)=>{
  const button=document.createElement('button');
  button.type='button';
  button.textContent=item.title;
  button.setAttribute('aria-pressed','false');
  button.onclick=()=>select(index);
  button.addEventListener('keydown',e=>{
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
    e.preventDefault();
    const next=(index+(e.key==='ArrowRight'?1:-1)+items.length)%items.length;
    buttons[next].focus();
    select(next);
  });
  controls.append(button);
  return button;
});

function stopRotation(){
  if(rotationTimer){clearTimeout(rotationTimer);rotationTimer=0;}
}
function updateRotation(){
  stopRotation();
  if(!inView||document.hidden||reduced.matches||incoming||!current)return;
  rotationTimer=setTimeout(()=>select((activeIndex+1)%items.length),durationFor(items[activeIndex]));
}
function updateLabels(index){
  activeIndex=index;
  const item=items[index];
  title.textContent=item.title;
  description.textContent=item.description;
  if(image){image.src=originalAsset(item.title);image.alt='';}
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
}
// Each actual app capture opens from a compact pill with a spring settle,
 // and collapses back to a pill on exit. The surrounding panel never moves.
function popupIn(layer){
  const img=layer?.el.querySelector('img');
  if(!img||layer.destroyed)return;
  layer.animation?.cancel();
  img.classList.remove('island-popup-motion');
  if(reduced.matches||typeof img.animate!=='function')return;
  layer.animation=img.animate([
    {opacity:0,transform:'translateY(-8px) scale(.72)',clipPath:'inset(42% 37% round 999px)',offset:0},
    {opacity:1,transform:'translateY(0px) scale(1.035)',clipPath:'inset(0% round 18px)',offset:.70},
    {opacity:1,transform:'translateY(0px) scale(1)',clipPath:'inset(0% round 0px)',offset:1}
  ],{duration:420,easing:'cubic-bezier(.18,.85,.28,1)',fill:'both'});
}
function popupOut(layer){
  const img=layer?.el.querySelector('img');
  if(!img||layer.destroyed)return;
  layer.animation?.cancel();
  if(reduced.matches||typeof img.animate!=='function'){layer.el.style.opacity='0';return;}
  layer.animation=img.animate([
    {opacity:1,transform:'translateY(0px) scale(1)',clipPath:'inset(0% round 0px)'},
    {opacity:0,transform:'translateY(-5px) scale(.78)',clipPath:'inset(42% 37% round 999px)'}
  ],{duration:200,easing:'cubic-bezier(.55,0,.8,.5)',fill:'both'});
}
function destroy(layer){
  if(!layer||layer.destroyed)return;
  layer.destroyed=true;
  clearTimeout(layer.timer);
  clearTimeout(layer.retireTimer);
  clearTimeout(layer.bluetoothTimer);
  layer.animation?.cancel();
  layer.dispose();
  layer.el.remove();
  retiring.delete(layer);
}
function clearLayers(){
  generation++;
  destroy(incoming);incoming=null;
  destroy(current);current=null;
  retiring.forEach(destroy);
  preloader=null;
  bluetoothPreloader=null;
}
function preloadNext(){
  if(!inView||document.hidden||reduced.matches)return;
  const url=previewAsset(items[(activeIndex+1)%items.length].title,false);
  preloader=new Image();
  preloader.decoding='async';
  preloader.fetchPriority='low';
  preloader.src=url;
  if(items[(activeIndex+1)%items.length].title==='Bluetooth'){
    bluetoothPreloader=new Image();
    bluetoothPreloader.decoding='async';
    bluetoothPreloader.src=bluetoothDisconnected;
  }
}
function select(index){
  desiredIndex=index;
  stopRotation();
  if(!inView||document.hidden){updateLabels(index);return;}
  if(current&&activeIndex===index&&!incoming){updateRotation();return;}
  const ticket=++generation;
  if(incoming){destroy(incoming);incoming=null;}
  // Keep the outgoing popup visible until the next asset is ready.
  const el=document.createElement('div');
  el.style.cssText='grid-area:1 / 1;min-width:0;opacity:0;transition:none;pointer-events:none;align-self:center';
  if(reduced.matches)el.style.transition='none';
  host.append(el);
  const item=items[index];
  const layer={el,dispose:mountIslandDemo(el,item,{bluetoothInterval:0}),destroyed:false,timer:0,retireTimer:0,bluetoothTimer:0};
  incoming=layer;
  const stage=el.querySelector('.island-stage');
  if(stage){
    stage.style.height=`calc(${frameHeight} - 2px)`;
    stage.style.background='transparent';
    stage.style.borderColor='transparent';
  }
  const img=el.querySelector('img');
  if(img){img.classList.remove('island-popup-motion');img.style.willChange='transform, opacity';}
  let fallback=false,finished=false;
  function reveal(){
    if(finished||ticket!==generation||layer.destroyed)return;
    finished=true;
    clearTimeout(layer.timer);
    const old=current;
    current=layer;
    incoming=null;
    updateLabels(index);
    el.style.pointerEvents='auto';
    requestAnimationFrame(()=>{
      if(layer.destroyed)return;
      el.style.opacity='1';
      popupIn(layer);
      if(old&&!old.destroyed){
        old.el.style.pointerEvents='none';
        popupOut(old);
        retiring.add(old);
        old.retireTimer=setTimeout(()=>destroy(old),reduced.matches?0:220);
      }
    });
    if(item.title==='Bluetooth'&&!reduced.matches&&img){
      layer.bluetoothTimer=setTimeout(()=>{
        if(layer.destroyed||current!==layer)return;
        img.src=bluetoothDisconnected;
        img.alt='Bluetooth — original disconnected popup';
        let played=false;
        const showDisconnected=()=>{if(!played&&current===layer){played=true;popupIn(layer);}};
        img.addEventListener('load',showDisconnected,{once:true});
        if(img.complete&&img.naturalWidth)showDisconnected();
      },2000);
    }
    preloadNext();
    updateRotation();
  }
  function tryFallback(){
    if(finished||ticket!==generation||layer.destroyed)return;
    if(fallback){reveal();return;}
    fallback=true;
    clearTimeout(layer.timer);
    img.src=originalAsset(item.title);
    layer.timer=setTimeout(reveal,1000);
  }
  if(img){
    img.addEventListener('load',reveal,{once:true});
    img.addEventListener('error',tryFallback,{once:true});
    if(img.complete&&img.naturalWidth)reveal();
    else layer.timer=setTimeout(tryFallback,1300);
  }else reveal();
}
function setVisibility(visible){
  inView=visible;
  if(inView&&!document.hidden){if(!current&&!incoming)select(desiredIndex);}
  else{stopRotation();clearLayers();}
}
document.addEventListener('visibilitychange',()=>setVisibility(inView));
reduced.addEventListener?.('change',()=>{
  clearLayers();
  if(inView&&!document.hidden)select(desiredIndex);
  updateRotation();
});
updateLabels(0);
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>setVisibility(!!entries[0]?.isIntersecting),{threshold:0.2});
  observer.observe(showcase);
}else setVisibility(true);
window.mountModalIslandDemo=(host,item)=>{modalDispose();modalDispose=mountIslandDemo(host,item)};
window.closeModalIslandDemo=()=>{modalDispose();modalDispose=()=>{}};
window.addEventListener('pagehide',()=>{stopRotation();clearLayers();modalDispose();},{once:true});
