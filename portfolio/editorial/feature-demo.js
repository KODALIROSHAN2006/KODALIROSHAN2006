import { items } from './island-items.js';
import { mountIslandDemo, originalAsset } from './island-simulator.js?v=popup2';

const showcase=document.querySelector('#feature-demo');
const controls=document.querySelector('#feature-controls');
const image=document.querySelector('#feature-image');
const title=document.querySelector('#feature-title');
const description=document.querySelector('#feature-description');
const host=document.querySelector('#feature-simulator');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let dispose=()=>{}, modalDispose=()=>{}, activeIndex=0, rotationTimer=0;
let inView=false, mounted=false, paused=false, controlFocused=false;
// Keep the popup's space reserved when its offscreen animation is unloaded.
host.style.minHeight=window.innerWidth<=480?'190px':'250px';
const displayTime=item=>['Music','Bluetooth','Timer','Privacy'].includes(item.title)?8000:5500;

const buttons=items.map((item,index)=>{
  const button=document.createElement('button');
  button.type='button';
  button.textContent=item.title;
  button.setAttribute('aria-pressed','false');
  button.onclick=()=>select(index);
  button.addEventListener('keydown',e=>{
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
    e.preventDefault();
    const offset=e.key==='ArrowRight'?1:-1;
    const next=(index+offset+items.length)%items.length;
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
  if(!inView||document.hidden||reduced.matches||paused||controlFocused)return;
  rotationTimer=setTimeout(()=>select((activeIndex+1)%items.length),displayTime(items[activeIndex]));
}
function unmount(){
  if(mounted){
    const height=host.getBoundingClientRect().height;
    if(height>0)host.style.minHeight=Math.ceil(height)+'px';
    dispose();dispose=()=>{};mounted=false;
  }
}
function renderSelection(){
  const item=items[activeIndex];
  title.textContent=item.title;
  description.textContent=item.description;
  if(image){image.src=originalAsset(item.title);image.alt='';}
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===activeIndex)));
  unmount();
  if(inView&&!document.hidden){
    dispose=mountIslandDemo(host,item);
    mounted=true;
  }
}
function select(index){
  activeIndex=index;
  renderSelection();
  updateRotation();
}
function setVisibility(visible){
  inView=visible;
  if(inView&&!document.hidden){
    if(!mounted)renderSelection();
  }else{
    unmount();
  }
  updateRotation();
}

// Autoplay is limited to the visible showcase, and pauses during keyboard use.
controls.addEventListener('focusin',e=>{controlFocused=e.target!==toggle&&e.target.matches(':focus-visible');if(controlFocused)stopRotation();else updateRotation();});
controls.addEventListener('focusout',e=>{if(!controls.contains(e.relatedTarget)||e.relatedTarget===toggle){controlFocused=false;updateRotation();}});
document.addEventListener('visibilitychange',()=>setVisibility(inView));
reduced.addEventListener?.('change',()=>{
  toggle.hidden=reduced.matches;
  renderSelection();
  updateRotation();
});
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>setVisibility(!!entries[0]?.isIntersecting),{threshold:0.2});
  observer.observe(showcase);
  renderSelection();
}else{
  setVisibility(true);
}
window.mountModalIslandDemo=(host,item)=>{modalDispose();modalDispose=mountIslandDemo(host,item)};
window.closeModalIslandDemo=()=>{modalDispose();modalDispose=()=>{}};
window.addEventListener('pagehide',()=>{stopRotation();unmount();modalDispose();},{once:true});
