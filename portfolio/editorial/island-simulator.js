/* Browser-only demonstrations inspired by the actual Windows popup artwork.
   No system APIs, permissions, audio playback, AI requests or device data. */
const icons={
 headset:'<path d="M3 13v-2a9 9 0 0 1 18 0v2M3 13h3v8H3a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2Zm18 0h-3v8h3a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2Z"/>',
 volume:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 brightness:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
 battery:'<rect x="2" y="6" width="18" height="12" rx="3"/><path d="M22 10v4M12 8l-4 5h4l-1 4 5-6h-5z"/>',
 moon:'<path d="M20.4 15.5A9 9 0 1 1 8.5 3.6a8 8 0 0 0 11.9 11.9Z"/>',
 timer:'<path d="M5 2h14M5 22h14M7 2v4a6 6 0 0 0 5 6 6 6 0 0 0-5 6v4M17 2v4a6 6 0 0 1-5 6 6 6 0 0 1 5 6v4"/><path d="M8 20h8l-4-5z" fill="currentColor"/>',
 spark:'<path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4Z"/>'
};
const icon=(key)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[key]+'</svg>';
const time=(s)=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const lyrics=['A quiet road beneath the sky','Soft lights drift across the night','The world moves on, and so do I','A little glow to guide the way'];
export const featureNames=['Music','Bluetooth','Timer','Charging','Volume','Brightness','Weather','Privacy','AI Assistant'];
export function mountIslandDemo(host,item,{compact=false}={}){
 if(!host||!featureNames.includes(item.title))return ()=>{};
 host.replaceChildren();host.classList.add('island-simulator');host.classList.toggle('island-compact',compact);
 const stage=document.createElement('div');stage.className='island-stage';
 const popup=document.createElement('div');popup.className='island-popup';popup.dataset.feature=item.title;
 const controls=document.createElement('div');controls.className='island-actions';
 stage.append(popup);host.append(stage);if(!compact)host.append(controls);
 let tick=()=>{},seconds=30,elapsed=0,playing=true,connected=true,charging=true,level=64,mic=true,cam=true,city=0,timerRunning=true,phase=0;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const animate=()=>{popup.classList.remove('island-pop-in');void popup.offsetWidth;popup.classList.add('island-pop-in')};
 const button=(label,fn)=>{if(compact)return null;const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);controls.append(b);return b};
 const slider=(label,value,fn)=>{if(compact)return;const field=document.createElement('label');field.textContent=label;const input=document.createElement('input');input.type='range';input.min='0';input.max='100';input.value=value;input.setAttribute('aria-label',label);input.addEventListener('input',()=>fn(Number(input.value)));field.append(input);controls.append(field)};
 const renderLevel=(key,value)=>{popup.innerHTML='<div class="island-row">'+icon(key)+'<span class="island-meter"><i style="width:'+value+'%"></i></span><strong>'+value+'%</strong></div>'};
 switch(item.title){
 case 'Music':{
  popup.innerHTML='<div class="island-music-head"><span class="island-album">◉</span><div><strong>Night Drive</strong><small>Demo session · silent</small></div><span class="island-eq"><i></i><i></i><i></i><i></i><i></i></span></div><div class="island-lyrics">'+lyrics.map(x=>'<p>'+x+'</p>').join('')+'</div><div class="island-playhead"><span>0:00</span><span class="island-meter"><i></i></span><span>0:24</span></div><div class="island-transport" aria-hidden="true">◀ &nbsp; <b>Ⅱ</b> &nbsp; ▶</div>';
  let pause;const update=()=>{popup.classList.toggle('island-paused',!playing);popup.querySelectorAll('.island-lyrics p').forEach((p,i)=>p.classList.toggle('current',i===Math.floor(elapsed/6)));popup.querySelector('.island-playhead>span:first-child').textContent=time(elapsed);popup.querySelector('.island-meter i').style.width=(elapsed/24*100)+'%';popup.querySelector('.island-transport b').textContent=playing?'Ⅱ':'▶';if(pause)pause.textContent=playing?'Pause':'Play'};
  pause=button('Pause',()=>{playing=!playing;update()});button('Replay',()=>{elapsed=0;playing=true;update()});tick=()=>{if(playing){elapsed=(elapsed+1)%24;update()}};update();break;
 }
 case 'Bluetooth':{
  const update=()=>{popup.innerHTML='<div class="island-row island-bluetooth">'+icon('headset')+'<div><strong>Headset '+(connected?'connected':'disconnected')+'</strong><small>Headphones</small></div>'+(connected?'<span class="island-green">84%<small>▰</small></span>':'<span class="island-muted">—</span>')+'</div>';animate();if(toggle)toggle.textContent=connected?'Disconnect':'Connect'};let toggle=button('Disconnect',()=>{connected=!connected;update()});tick=()=>{if(compact&&++phase%4===0){connected=!connected;update()}};update();break;
 }
 case 'Timer':{
  popup.innerHTML='<div class="island-row island-timer"><span class="island-timer-ring">'+icon('timer')+'</span><strong>0:30</strong></div>';let pause;const update=()=>{popup.querySelector('strong').textContent=seconds?time(seconds):'Done';popup.querySelector('.island-timer-ring').style.setProperty('--remaining',seconds/30*100+'%');if(pause)pause.textContent=timerRunning?'Pause':seconds?'Resume':'Start'};pause=button('Pause',()=>{if(!seconds)seconds=30;timerRunning=!timerRunning;update()});button('Reset',()=>{seconds=30;timerRunning=true;update()});tick=()=>{if(timerRunning&&seconds>0){seconds--;if(!seconds)timerRunning=false;update()}else if(compact&&!seconds){seconds=30;timerRunning=true;update()}};update();break;
 }
 case 'Charging':{
  const update=()=>{popup.innerHTML='<div class="island-row">'+icon('battery')+'<strong>'+(charging?'Charging':'Unplugged')+'</strong><span class="'+(charging?'island-green':'island-muted')+'">'+level+'%</span></div>';if(toggle)toggle.textContent=charging?'Unplug':'Plug in'};let toggle=button('Unplug',()=>{charging=!charging;update();animate()});tick=()=>{if(charging&&level<100&&++phase%2===0){level++;update()}if(compact&&level===100)level=64};update();break;
 }
 case 'Volume':case 'Brightness':{
  const key=item.title.toLowerCase();level=key==='volume'?46:64;const update=()=>renderLevel(key,level);slider(item.title,level,v=>{level=v;update()});tick=()=>{if(compact){level=40+Math.round(35*(1+Math.sin(++phase/2))/2);update()}};update();break;
 }
 case 'Weather':{
  const cities=[['Vijayawada',26,'Clear'],['Tirupati',28,'Partly cloudy']];const update=()=>{const [name,temp,condition]=cities[city];popup.innerHTML='<div class="island-weather-head"><span>‹</span><strong>Weather</strong><small>'+name+'</small></div><div class="island-row island-weather-now">'+icon('moon')+'<strong>'+temp+'°</strong><div>'+condition+'<small>Feels like '+(temp+2)+'°</small><small>Wind 3 m/s</small></div></div><div class="island-forecast">'+[0,1,2,3,4].map((n)=>'<div><small>'+String(19+n)+':00</small>'+icon('moon')+'<b>'+(temp-Math.ceil(n/2))+'°</b></div>').join('')+'</div>';animate()};button('Change sample city',()=>{city=(city+1)%cities.length;update()});tick=()=>{if(compact&&++phase%5===0){city=(city+1)%cities.length;update()}};update();break;
 }
 case 'Privacy':{
  const update=()=>{popup.innerHTML='<div class="island-row island-privacy"><i aria-label="Microphone '+(mic?'active':'inactive')+'" class="privacy-dot '+(mic?'mic on':'')+'"></i><strong>'+new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})+'</strong><i aria-label="Camera '+(cam?'active':'inactive')+'" class="privacy-dot '+(cam?'cam on':'')+'"></i></div>';if(micro)micro.textContent=mic?'Mic off':'Mic on';if(camera)camera.textContent=cam?'Camera off':'Camera on'};let micro=button('Mic off',()=>{mic=!mic;update()}),camera=button('Camera off',()=>{cam=!cam;update()});tick=()=>{if(compact&&++phase%3===0){mic=!mic;cam=!cam}update()};update();break;
 }
 case 'AI Assistant':{
  popup.innerHTML='<div class="island-weather-head"><span>‹</span><strong>AI Assistant</strong><small>Demo</small></div><div class="island-ai-input">'+icon('spark')+'<span>Ask anything...</span><b>↑</b></div><div class="island-ai-answer">Try a sample question</div>';
  const answer=popup.querySelector('.island-ai-answer');let timer=null,done=false;const ask=()=>{clearTimeout(timer);popup.querySelector('.island-ai-input span').textContent='What is machine learning?';answer.textContent='Thinking…';done=false;timer=setTimeout(()=>{answer.textContent='Machine learning helps systems learn patterns from data and make predictions.';done=true},850)};button('Try sample question',ask);tick=()=>{if(compact&&++phase%5===0){if(done){answer.textContent='Try a sample question';popup.querySelector('.island-ai-input span').textContent='Ask anything...';done=false}else ask()}};host._cancelAI=()=>clearTimeout(timer);break;
 }
 }
 animate();const timer=window.setInterval(()=>{if(document.hidden||!host.isConnected||(compact&&reduced))return;tick()},1000);
 return ()=>{clearInterval(timer);host._cancelAI?.();host._cancelAI=null;host.replaceChildren()};
}
