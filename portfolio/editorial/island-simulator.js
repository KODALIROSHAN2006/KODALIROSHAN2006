/* Original v1.0 app-rendered GIFs and still captures. The static popups have
   presentation-only entrance/exit motion; no fabricated device or app data. */
export const captureRevision='38d86b0421db5943be64c8fcd62590ffaa15b9c2';
const base='assets/app-captures/';
const gifBase='https://raw.githubusercontent.com/KODALIROSHAN2006/Dynamic_Island/'+captureRevision+'/docs/images/current-v1.0/';
const originalMotion={Music:'music-falling-stars.gif',Timer:'Timer-Current.gif',Privacy:'privacy.gif'};
const names={Music:'music',Bluetooth:'bluetooth',Timer:'timer',Charging:'charging',Volume:'volume',Brightness:'brightness',Weather:'weather',Privacy:'privacy','AI Assistant':'ai-assistant'};
export const featureNames=Object.keys(names);
export const originalAsset=(title)=>base+(names[title]||'privacy')+'.webp';
export function mountIslandDemo(host,item,{compact=false}={}){
 if(!host||!names[item.title])return ()=>{};
 host.replaceChildren();host.classList.add('island-simulator');host.classList.toggle('island-compact',compact);
 const stage=document.createElement('div');stage.className='island-stage';
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const gif=originalMotion[item.title];
 const img=document.createElement('img');img.className='island-original';img.alt=item.title+' — original v1.0 app popup';img.src=!reduced&&gif?gifBase+gif:originalAsset(item.title);img.decoding='async';img.draggable=false;stage.append(img);host.append(stage);
 let cycle=null,connected=true;
 if(!reduced&&!gif){img.classList.add('island-popup-motion');if(item.title==='Bluetooth'){cycle=setInterval(()=>{if(document.hidden||!host.isConnected)return;connected=!connected;img.src=connected?originalAsset(item.title):base+'bluetooth-disconnected.webp';},5800);}}
 if(!compact){
  const links=document.createElement('div');links.className='island-actions';
  const full=document.createElement('a');full.className='island-source-link';full.href=img.src;full.target='_blank';full.rel='noopener';full.textContent='View full-size screenshot ↗';links.append(full);
  const extra={Bluetooth:['bluetooth-disconnected','Disconnected screenshot'],'AI Assistant':['ai-providers','AI providers screenshot']}[item.title];
  if(extra){const a=document.createElement('a');a.className='island-source-link';a.href=base+extra[0]+'.webp';a.target='_blank';a.rel='noopener';a.textContent=extra[1]+' ↗';links.append(a);}
  host.append(links);
 }
 return ()=>{clearInterval(cycle);host.replaceChildren();};
}
