/* Original v1.0 app-rendered GIFs and still captures. The static popups have
   presentation-only entrance/exit motion; no fabricated device or app data. */
export const captureRevision='38d86b0421db5943be64c8fcd62590ffaa15b9c2';
const base='assets/app-captures/';
const gifBase='https://raw.githubusercontent.com/KODALIROSHAN2006/Dynamic_Island/'+captureRevision+'/docs/images/current-v1.0/';
const originalMotion={Music:'music-falling-stars.gif',Timer:'Timer-Current.gif',Privacy:'privacy.gif'};
const names={Music:'music',Bluetooth:'bluetooth',Timer:'timer',Charging:'charging',Volume:'volume',Brightness:'brightness',Weather:'weather',Privacy:'privacy','AI Assistant':'ai-assistant'};
export const featureNames=Object.keys(names);
export const originalAsset=(title)=>base+(names[title]||'privacy')+'.webp';
export const previewAsset=(title,reduced=false)=>!reduced&&originalMotion[title]?gifBase+originalMotion[title]:originalAsset(title);
export function mountIslandDemo(host,item,{compact=false,bluetoothInterval=5800}={}){
 if(!host||!names[item.title])return ()=>{};
 host.replaceChildren();host.classList.add('island-simulator');host.classList.toggle('island-compact',compact);
 const stage=document.createElement('div');stage.className='island-stage';
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const gif=originalMotion[item.title];
 const img=document.createElement('img');img.className='island-original';img.alt=item.title+' — original v1.0 app popup';img.src=previewAsset(item.title,reduced);img.decoding='async';img.draggable=false;stage.append(img);host.append(stage);
 let cycle=null,connected=true;
 if(!reduced&&!gif){img.classList.add('island-popup-motion');if(item.title==='Bluetooth'&&bluetoothInterval>0){cycle=setInterval(()=>{if(document.hidden||!host.isConnected)return;connected=!connected;img.src=connected?originalAsset(item.title):base+'bluetooth-disconnected.webp';},bluetoothInterval);}}
 // Keep the original popup preview only; no extra screenshot links.
 return ()=>{clearInterval(cycle);host.replaceChildren();};
}
