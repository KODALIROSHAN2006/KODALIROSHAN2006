import { items } from './island-items.js';
import { mountIslandDemo, originalAsset, previewAsset } from './island-simulator.js?v=popup3';

const showcase=document.querySelector('#feature-demo');
const controls=document.querySelector('#feature-controls');
const image=document.querySelector('#feature-image');
const title=document.querySelector('#feature-title');
const description=document.querySelector('#feature-description');
const host=document.querySelector('#feature-simulator');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let modalDispose=()=>{}, activeIndex=0, desiredIndex=0, rotationTimer=0;
let inView=false, paused=false, controlFocused=false, current=null, incoming=null, preloader=null;
let generation=0, retiring=new Set();
const HOLD=4000;
const FRAME='clamp(250px, 33.6vw, 430px)';
host.style.display='grid';
host.style.gridTemplateColumns='minmax(0,1fr)';
host.style.minHeight=window.innerWidth<=480?'clamp(190px,72vw,348px)':FRAME;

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

const toggle=document.createElement('button');
toggle.type='button';
toggle.textContent='Pause';
toggle.setAttribute('aria-label','Pause automatic popup rotation');
toggle.hidden=reduced.matches;
toggle.onclick=()=>{
  paused=!paused;
  toggle.textContent=paused?'Play':'Pause';
  toggle.setAttribute('aria-label',paused?'Play automatic popup rotation':'Pause automatic popup rotation');
  updateRotation();
};
controls.append(toggle);

function stopRotation(){
  if(rotationTimer){clearTimeout(rotationTimer);rotationTimer=0;}
}
function updateRotation(){
  stopRotation();
  if(!inView||document.hidden||reduced.matches||paused||controlFocused||incoming||!current)return;
  rotationTimer=setTimeout(()=>select((activeIndex+1)%items.length),HOLD);
}
function updateLabels(index){
  activeIndex=index;
  const item=items[index];
  title.textContent=item.title;
  description.textContent=item.description;
  if(image){image.src=originalAsset(item.title);image.alt='';}
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
}
function destroy(layer){
  if(!layer||layer.destroyed)return;
  layer.destroyed=true;
  clearTimeout(layer.timer);
  clearTimeout(layer.retireTimer);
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
}
function preloadNext(){
  if(!inView||document.hidden||reduced.matches||paused)return;
  const url=previewAsset(items[(activeIndex+1)%items.length].title,false);
  preloader=new Image();
  preloader.decoding='async';
  preloader.fetchPriority='low';
  preloader.src=url;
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
  el.style.cssText='grid-area:1 / 1;min-width:0;opacity:0;transition:opacity 220ms ease;pointer-events:none;align-self:center';
  if(reduced.matches)el.style.transition='none';
  host.append(el);
  const item=items[index];
  const layer={el,dispose:mountIslandDemo(el,item),destroyed:false,timer:0,retireTimer:0};
  incoming=layer;
  const stage=el.querySelector('.island-stage');
  if(stage)stage.style.height=window.innerWidth<=480?'clamp(190px,72vw,348px)':FRAME;
  const img=el.querySelector('img');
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
      if(old&&!old.destroyed){
        old.el.style.pointerEvents='none';
        old.el.style.opacity='0';
        retiring.add(old);
        old.retireTimer=setTimeout(()=>destroy(old),reduced.matches?0:250);
      }
    });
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
controls.addEventListener('focusin',e=>{controlFocused=e.target!==toggle&&e.target.matches(':focus-visible');if(controlFocused)stopRotation();else updateRotation();});
controls.addEventListener('focusout',e=>{if(!controls.contains(e.relatedTarget)||e.relatedTarget===toggle){controlFocused=false;updateRotation();}});
document.addEventListener('visibilitychange',()=>setVisibility(inView));
reduced.addEventListener?.('change',()=>{
  toggle.hidden=reduced.matches;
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
