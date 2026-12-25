/* Static screenshots from the verified v1.0 app renders, not a simulated app.
   GIF previews are represented by genuine still frames from those captures. */
export const captureRevision='38d86b0421db5943be64c8fcd62590ffaa15b9c2';
const base='assets/app-captures/';
const names={Music:'music',Bluetooth:'bluetooth',Timer:'timer',Charging:'charging',Volume:'volume',Brightness:'brightness',Weather:'weather',Privacy:'privacy','AI Assistant':'ai-assistant'};
export const featureNames=Object.keys(names);
export const originalAsset=(title)=>base+(names[title]||'privacy')+'.webp';
export function mountIslandDemo(host,item,{compact=false}={}){
 if(!host||!names[item.title])return ()=>{};
 host.replaceChildren();host.classList.add('island-simulator');host.classList.toggle('island-compact',compact);
 const stage=document.createElement('div');stage.className='island-stage';
 const img=document.createElement('img');img.className='island-original';img.alt=item.title+' — original v1.0 app screenshot';img.src=originalAsset(item.title);img.decoding='async';img.draggable=false;stage.append(img);host.append(stage);
 if(!compact){
  const links=document.createElement('div');links.className='island-actions';
  const full=document.createElement('a');full.className='island-source-link';full.href=img.src;full.target='_blank';full.rel='noopener';full.textContent='View full-size screenshot ↗';links.append(full);
  const extra={Bluetooth:['bluetooth-disconnected','Disconnected screenshot'],'AI Assistant':['ai-providers','AI providers screenshot']}[item.title];
  if(extra){const a=document.createElement('a');a.className='island-source-link';a.href=base+extra[0]+'.webp';a.target='_blank';a.rel='noopener';a.textContent=extra[1]+' ↗';links.append(a);}
  host.append(links);
 }
 return ()=>host.replaceChildren();
}
