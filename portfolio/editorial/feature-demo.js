import { items } from './island-items.js';
import { mountIslandDemo, originalAsset } from './island-simulator.js';
const controls=document.querySelector('#feature-controls');
const image=document.querySelector('#feature-image');
const title=document.querySelector('#feature-title');
const description=document.querySelector('#feature-description');
const host=document.querySelector('#feature-simulator');
let dispose=()=>{},modalDispose=()=>{};
const buttons=items.map(item=>{
  const button=document.createElement('button');
  button.type='button';button.textContent=item.title;button.setAttribute('aria-pressed','false');
  button.onclick=()=>select(item);button.addEventListener('keydown',e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;e.preventDefault();const offset=e.key==='ArrowRight'?1:-1;const next=(items.indexOf(item)+offset+items.length)%items.length;buttons[next].focus();select(items[next])});controls.append(button);return button;
});
function select(item){
  dispose();title.textContent=item.title;description.textContent=item.description;
  if(image){image.src=originalAsset(item.title);image.alt="";}
  dispose=mountIslandDemo(host,item);
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(items[i]===item)));
}
window.mountModalIslandDemo=(host,item)=>{modalDispose();modalDispose=mountIslandDemo(host,item)};
window.closeModalIslandDemo=()=>{modalDispose();modalDispose=()=>{}};
select(items.find(item=>item.title==='Weather')||items[0]);
