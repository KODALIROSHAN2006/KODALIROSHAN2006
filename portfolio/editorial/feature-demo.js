import { items } from './island-items.js';
const controls=document.querySelector('#feature-controls');
const image=document.querySelector('#feature-image');
const title=document.querySelector('#feature-title');
const description=document.querySelector('#feature-description');
const buttons=items.map(item=>{
  const button=document.createElement('button');
  button.type='button';button.textContent=item.title;button.setAttribute('aria-pressed','false');
  button.onclick=()=>select(item);controls.append(button);return button;
});
function select(item) {
  title.textContent=item.title;description.textContent=item.description;
  image.src=item.src;image.alt=item.alt;
  buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(items[i]===item)));
}
select(items.find(item=>item.title==='Weather') || items[0]);
