import { mountIslandDemo, originalAsset } from './island-simulator.js';
/**
 * WorksWheel - 3D Vertical Drum & Ring Portfolio Index Component
 * Vanilla JavaScript Implementation of the WorksWheel React Component
 */

const CARD_H = 0.38; // front card height, of the stage
const CARD_MAX_W = 0.34; // ... but never wider than this much of the stage
const CARD_RATIO = 1.45; // card width / height
const STEP = 40; // degrees between cards on the drum
const DRUM = 2.22; // drum radius, in card heights - and everything below likewise
const LENS = 2.7; // perspective distance
const RING_R = 1.14; // ring radius
const BOW = 1.82;
const TITLE = 0.115; // ring label and front-card title
const INDEX = 0.038; // the index down the right-hand side
const CULL = 1.6;

const WHEEL_UNITS = 900;
const DRAG_UNITS = 420;
const SETTLE = 140;
const EASE = 0.12;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rad = (deg) => (deg * Math.PI) / 180;
const bowAt = (drumDeg, bow) => -bow * (1 - Math.cos(rad(drumDeg)));

function place(ringDeg, drumDeg, ringR, drumR, bow, m) {
  return (
    `translateX(${m * bowAt(drumDeg, bow)}px)` +
    ` rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px)` +
    ` rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`
  );
}

export const DEFAULT_WORKS = [
  {
    "src": "assets/island-0.svg",
    "image": "assets/island-0.svg",
    "alt": "Music actual app artwork",
    "title": "Music",
    "subtitle": "Dynamic Island for Windows",
    "description": "Playback, album artwork and lyrics when available.",
    "link": "https://github.com/KODALIROSHAN2006/Dynamic_Island",
    "tools": [
      "Python",
      "PySide6",
      "Windows APIs"
    ],
    "deliverables": [
      "Actual app preview",
      "Windows desktop companion"
    ],
    "stats": "v1.0 unsigned test build. Preview displays sample device data."
  },
  {
    "src": "assets/island-1.svg",
    "image": "assets/island-1.svg",
    "alt": "Bluetooth actual app artwork",
    "title": "Bluetooth",
    "subtitle": "Dynamic Island for Windows",
    "description": "Windows device connection notifications.",
    "link": "https://github.com/KODALIROSHAN2006/Dynamic_Island",
    "tools": [
      "Python",
      "PySide6",
      "Windows APIs"
    ],
    "deliverables": [
      "Actual app preview",
      "Windows desktop companion"
    ],
    "stats": "v1.0 unsigned test build. Preview displays sample device data."
  },
  {
    "src": "assets/island-2.svg",
    "image": "assets/island-2.svg",
    "alt": "Timer actual app artwork",
    "title": "Timer",
    "subtitle": "Dynamic Island for Windows",
    "description": "Timer and Pomodoro countdown.",
    "link": "https://github.com/KODALIROSHAN2006/Dynamic_Island",
    "tools": [
      "Python",
      "PySide6",
      "Windows APIs"
    ],
    "deliverables": [
      "Actual app preview",
      "Windows desktop companion"
    ],
    "stats": "v1.0 unsigned test build. Preview displays sample device data."
  },
  {
    "src": "assets/island-3.svg",
    "image": "assets/island-3.svg",
    "alt": "Charging actual app artwork",
    "title": "Charging",
    "subtitle": "Dynamic Island for Windows",
    "description": "Charging notifications based on Windows reports.",
    "link": "https://github.com/KODALIROSHAN2006/Dynamic_Island",
    "tools": [
      "Python",
      "PySide6",
      "Windows APIs"
    ],
    "deliverables": [
      "Actual app preview",
      "Windows desktop companion"
    ],
    "stats": "v1.0 unsigned test build. Preview displays sample device data."
  },
  {
    "src": "assets/island-4.svg",
    "image": "assets/island-4.svg",
    "alt": "Volume actual app artwork",
    "title": "Volume",
    "subtitle": "Dynamic Island for Windows",
    "description": "Adjust available system volume.",
    "link": "https://github.com/KODALIROSHAN2006/Dynamic_Island",
    "tools": [
      "Python",
      "PySide6",
      "Windows APIs"
    ],
    "deliverables": [
      "Actual app preview",
      "Windows desktop companion"
    ],
    "stats": "v1.0 unsigned test build. Preview displays sample device data."
  },
  {
    "src": "assets/island-5.svg",
    "image": "assets/island-5.svg",
    "alt": "Brightness actual app artwork",
    "title": "Brightness",
    "subtitle": "Dynamic Island for Windows",
    "description": "Adjust supported display brightness.",
    "link": "https://github.com/KODALIROSHAN2006/Dynamic_Island",
    "tools": [
      "Python",
      "PySide6",
      "Windows APIs"
    ],
    "deliverables": [
      "Actual app preview",
      "Windows desktop companion"
    ],
    "stats": "v1.0 unsigned test build. Preview displays sample device data."
  },
  {
    "src": "assets/island-6.svg",
    "image": "assets/island-6.svg",
    "alt": "Weather actual app artwork",
    "title": "Weather",
    "subtitle": "Dynamic Island for Windows",
    "description": "Location-based weather information.",
    "link": "https://github.com/KODALIROSHAN2006/Dynamic_Island",
    "tools": [
      "Python",
      "PySide6",
      "Windows APIs"
    ],
    "deliverables": [
      "Actual app preview",
      "Windows desktop companion"
    ],
    "stats": "v1.0 unsigned test build. Preview displays sample device data."
  },
  {
    "src": "assets/island-7.svg",
    "image": "assets/island-7.svg",
    "alt": "Privacy actual app artwork",
    "title": "Privacy",
    "subtitle": "Dynamic Island for Windows",
    "description": "Opt-in Windows microphone and camera indicators.",
    "link": "https://github.com/KODALIROSHAN2006/Dynamic_Island",
    "tools": [
      "Python",
      "PySide6",
      "Windows APIs"
    ],
    "deliverables": [
      "Actual app preview",
      "Windows desktop companion"
    ],
    "stats": "v1.0 unsigned test build. Preview displays sample device data."
  },
  {
    "src": "assets/island-8.svg",
    "image": "assets/island-8.svg",
    "alt": "AI Assistant actual app artwork",
    "title": "AI Assistant",
    "subtitle": "Dynamic Island for Windows",
    "description": "Optional AI integrations with user-provided credentials.",
    "link": "https://github.com/KODALIROSHAN2006/Dynamic_Island",
    "tools": [
      "Python",
      "PySide6",
      "Windows APIs"
    ],
    "deliverables": [
      "Actual app preview",
      "Windows desktop companion"
    ],
    "stats": "v1.0 unsigned test build. Preview displays sample device data."
  }
];

export function initWorksWheel(container, options = {}) {
  if (!container) return null;

  const items = options.items || DEFAULT_WORKS;
  const label = options.label || "Works '26";
  const action = options.action || null;
  const onSelect = options.onSelect || null;

  const count = items.length;
  const last = Math.max(count - 1, 0);

  const mobile = options.mobile === true;
  const pageScroll = options.pageScroll === true;
  let turn = mobile && !pageScroll ? 1 : 0;
  let target = mobile && !pageScroll ? 1 : 0;
  let active = 0;
  let stage = { w: container.clientWidth || 800, h: container.clientHeight || 600 };
  let reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Build DOM Structure
  container.innerHTML = "";
  container.classList.add("relative", "w-full", "h-full", "overflow-hidden", "select-none");

  const section = document.createElement("section");
  section.setAttribute("aria-label", label);
  section.className = "relative w-full h-full min-h-[24rem] overflow-hidden select-none bg-transparent text-neutral-900";

  // Stage (perspective container)
  const stageEl = document.createElement("div");
  stageEl.tabIndex = 0;
  stageEl.role = "listbox";
  stageEl.setAttribute("aria-label", label);
  stageEl.className = "absolute inset-0 cursor-grab touch-pan-x outline-none focus-visible:outline-2 focus-visible:outline-neutral-900 focus-visible:-outline-offset-4 active:cursor-grabbing";

  // Wheel (preserve-3d anchor)
  if(mobile){section.classList.add("wheel-mobile-section");stageEl.classList.add("wheel-mobile-stage");stageEl.style.touchAction="pan-y";}
  const wheelEl = document.createElement("div");
  wheelEl.className = "absolute top-1/2 left-1/2 pointer-events-none";
  wheelEl.style.transformStyle = "preserve-3d";

  // Cards
  const cardRefs = [];
  let demoIndex=-1,disposeDemo=()=>{};
  items.forEach((item, i) => {
    const card = document.createElement("div");
    card.id = `works-wheel-${i}`;
    card.role = "option";
    card.setAttribute("aria-selected", i === 0 ? "true" : "false");
    card.className = "group absolute cursor-pointer pointer-events-auto [backface-visibility:hidden]";
    card.style.transformStyle = "preserve-3d";
    card.style.willChange = "transform, opacity";

    const face = document.createElement("div");
    face.className = "relative block w-full h-full overflow-hidden rounded-2xl bg-white border border-neutral-300/80 shadow-[0_20px_45px_-15px_rgba(0,0,0,0.12),0_4px_12px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_28px_50px_-10px_rgba(0,0,0,0.22)] hover:border-neutral-500";
    face.style.willChange = "transform";
    face.style.transformOrigin = "center center";

    const img = document.createElement("img");
    img.src = originalAsset(item.title);
    img.alt = item.title;
    img.draggable = false;
    img.className = "w-full h-full wheel-original-media select-none pointer-events-none";
    img.loading = "lazy";img.decoding="async";

    face.appendChild(img);

    // Subtle gradient overlay for card readability
    const gradientOverlay = document.createElement("div");
    gradientOverlay.className = "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent";
    face.appendChild(gradientOverlay);

    // Bottom subtle info badge on card (title only, no view button)
    const cardInfo = document.createElement("div");
    cardInfo.className = "pointer-events-none absolute left-3.5 bottom-3.5 right-3.5 flex items-center";
    cardInfo.innerHTML = `
      <span class="text-[11px] font-mono tracking-wider text-white drop-shadow-sm font-semibold truncate max-w-full">
        ${item.title}
      </span>
    `;
    face.appendChild(cardInfo);

    card.appendChild(face);

    // Click on card
    card.addEventListener("click", (e) => {
      if (dragDelta > 6) return; // Ignore drag clicks
      if (active === i) {
        if (onSelect) {
          onSelect(i, item);
        } else if (window.openProjectModal) {
          window.openProjectModal(item);
        } else if (item.href && item.href.startsWith("http")) {
          window.open(item.href, "_blank");
        }
      } else {
        if(pageScroll&&options.onNavigate)options.onNavigate(i+1);else to(i+1);
      }
    });

    wheelEl.appendChild(card);
    cardRefs.push(card);
  });

  stageEl.appendChild(wheelEl);
  section.appendChild(stageEl);

  // Center ring label ("Works '26" or "Landing Pages")
  const labelEl = document.createElement("div");
  labelEl.className = "pointer-events-none absolute inset-0 grid place-items-center tracking-tight font-black uppercase text-center text-neutral-900 select-none z-10 transition-opacity duration-300";
  labelEl.textContent = label;
  section.appendChild(labelEl);

  // Front-card title
  const titleEl = document.createElement("div");
  titleEl.className = "pointer-events-none absolute top-1/2 left-[5%] md:left-[7%] -translate-y-1/2 tracking-tight font-black uppercase text-neutral-900 opacity-0 select-none z-10 max-w-[42%] leading-[1.05]";
  if(mobile)titleEl.classList.add("wheel-mobile-title");
  titleEl.textContent = items[0] ? items[0].title : "";
  section.appendChild(titleEl);

  // Side Index List
  const indexList = document.createElement("ol");
  indexList.className = "text-neutral-500 absolute top-[7%] right-[3%] text-right leading-[1.75] z-20 space-y-0.5 select-none font-mono";
  if(mobile)indexList.classList.add("wheel-mobile-index");
  const indexButtons = [];

  items.forEach((item, i) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = item.title;
    btn.className = "cursor-pointer transition-all duration-200 text-[11px] md:text-xs tracking-wider outline-none text-neutral-400 hover:text-neutral-900 block ml-auto";
    if (i === 0) {
      btn.className = "cursor-pointer transition-all duration-200 text-[11px] md:text-xs tracking-wider outline-none text-neutral-900 font-bold block ml-auto underline decoration-2 underline-offset-4";
    }
    btn.addEventListener("click", () => {
      to(i + 1);
    });
    li.appendChild(btn);
    indexList.appendChild(li);
    indexButtons.push(btn);
  });
  section.appendChild(indexList);

  // Bottom helper pill
  const hintPill = document.createElement("div");
  hintPill.className = "pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-neutral-200 shadow-sm backdrop-blur-md text-[10px] md:text-[11px] font-mono text-neutral-600 uppercase tracking-wider";
  hintPill.innerHTML = `
    <svg class="w-3 h-3 text-neutral-500 animate-bounce" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path d="M19 14l-7 7m0 0l-7-7m7 7V3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <span>SCROLL OR DRAG DRUM TO CYCLE</span>
  `;
  if(mobile){hintPill.classList.add("wheel-mobile-hint");hintPill.textContent="SCROLL UP OR DOWN TO CYCLE";}
  section.appendChild(hintPill);

  container.appendChild(section);

  // Geometry computation
  let currentMetrics = calculateMetrics();

  function calculateMetrics() {
    const w = stage.w || 800;
    const h = stage.h || 600;
    const cardW = mobile ? Math.min(h*.52*CARD_RATIO,w*.86) : Math.min(h * CARD_H * CARD_RATIO, w * CARD_MAX_W);
    const cardH = cardW / CARD_RATIO;
    const drumR = cardH * DRUM;
    const ringR = pageScroll ? Math.min(cardH * RING_R,h*.30,w*.30) : cardH * RING_R;
    const ringScale = count
      ? clamp((((2 * Math.PI * ringR) / count) * 0.82) / (cardW || 1), 0.16, 1)
      : 1;

    return {
      cardW,
      cardH,
      ringR,
      ringScale,
      drumR,
      bow: cardH * BOW,
      depth: cardH * LENS,
      title: Math.max(22, cardH * TITLE),
      index: Math.max(10, cardH * INDEX),
    };
  }

  function applyMetrics() {
    currentMetrics = calculateMetrics();
    stageEl.style.perspective = `${currentMetrics.depth}px`;

    cardRefs.forEach((card) => {
      card.style.width = `${currentMetrics.cardW}px`;
      card.style.height = `${currentMetrics.cardH}px`;
      card.style.marginLeft = `${-currentMetrics.cardW / 2}px`;
      card.style.marginTop = `${-currentMetrics.cardH / 2}px`;
    });

    labelEl.style.fontSize = `${currentMetrics.title}px`;
    titleEl.style.fontSize = `${currentMetrics.title * 0.9}px`;
  }

  applyMetrics();

  // ResizeObserver
  const ro = new ResizeObserver(() => {
    stage = { w: stageEl.clientWidth, h: stageEl.clientHeight };
    applyMetrics();
    wakeWheel();
  });
  ro.observe(stageEl);

  // Target steering
  function to(next) {
    target = clamp(next, mobile && !pageScroll ? 1 : 0, last + 1);
    wakeWheel();
  }

  // Wheel interaction
  let settlingTimer = null;
  const onWheel = (event) => {
    if(pageScroll)return;
    const delta = event.deltaY;
    const next = target + delta / WHEEL_UNITS;
    // Native listener: cancellable only while inside wheel range so page scrolls on at edges
    if (next > (mobile?1:0) && next < last + 1) {
      event.preventDefault();
    }
    to(next);
    clearTimeout(settlingTimer);
    settlingTimer = setTimeout(() => {
      to(Math.round(target));
    }, SETTLE);
  };
  stageEl.addEventListener("wheel", onWheel, { passive: false });

  // Pointer drag interaction
  let isPointerDown = false;
  let dragStartY = 0;
  let dragStartX = 0;
  let dragDelta = 0;

  stageEl.addEventListener("pointerdown", (event) => {
    if(pageScroll||mobile&&event.pointerType==="touch")return;
    isPointerDown = true;
    dragStartY = event.clientY;
    dragStartX = event.clientX;
    dragDelta = 0;
    // Let ordinary card clicks reach their target. Capture only a real drag.
  });

  stageEl.addEventListener("pointermove", (event) => {
    if (!isPointerDown) return;
    const diff = dragStartY - event.clientY;
    dragDelta += Math.abs(diff);
    if(dragDelta>6&&!stageEl.hasPointerCapture(event.pointerId)){
      try{stageEl.setPointerCapture(event.pointerId)}catch(_){}
    }
    if(dragDelta>6)to(target + diff / (mobile ? Math.max(100,stage.h*.42) : DRAG_UNITS));
    dragStartY = event.clientY;
    dragStartX = event.clientX;
  });

  const endDrag = (event) => {
    if (!isPointerDown) return;
    isPointerDown = false;
    try {
      stageEl.releasePointerCapture(event.pointerId);
    } catch (_) {}
    if (mobile||target > 1) {
      to(Math.round(target));
    }
  };

  stageEl.addEventListener("pointerup", endDrag);
  stageEl.addEventListener("pointercancel", endDrag);

  // Touch-only vertical drum drag; native page scroll is available outside the drum and at its ends.
  let touchTrack=null;
  const beginTouch=e=>{if(!mobile||e.touches.length!==1)return;const t=e.touches[0];touchTrack={x:t.clientX,y:t.clientY,startX:t.clientX,startY:t.clientY,axis:null};dragDelta=0;};
  const moveTouch=e=>{if(!touchTrack||e.touches.length!==1)return;const t=e.touches[0];const dx=t.clientX-touchTrack.startX,dy=t.clientY-touchTrack.startY;if(!touchTrack.axis&&Math.max(Math.abs(dx),Math.abs(dy))>7)touchTrack.axis=Math.abs(dy)>Math.abs(dx)?"vertical":"horizontal";if(touchTrack.axis!=="vertical")return;const delta=touchTrack.y-t.clientY;touchTrack.y=t.clientY;dragDelta+=Math.abs(delta);const next=target+delta/Math.max(90,stage.h*.38);if((delta>0&&target>=last+1)||(delta<0&&target<=1))return;if(!e.cancelable)return;e.preventDefault();to(next);};
  const finishTouch=()=>{if(!touchTrack)return;touchTrack=null;if(dragDelta>6)to(Math.round(target));};
  if(mobile&&!pageScroll){stageEl.addEventListener("touchstart",beginTouch,{passive:true});stageEl.addEventListener("touchmove",moveTouch,{passive:false});stageEl.addEventListener("touchend",finishTouch,{passive:true});stageEl.addEventListener("touchcancel",finishTouch,{passive:true});}

  // Keyboard navigation
  stageEl.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if(onSelect)onSelect(active,items[active]);
    } else if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      if(pageScroll&&options.onNavigate)options.onNavigate(Math.round(target)+1);else to(Math.round(target)+1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      if(pageScroll&&options.onNavigate)options.onNavigate(Math.round(target)-1);else to(Math.round(target)-1);
    }
  });

  // UI Active State Update
  function showActiveDemo(index) {
    if(index===demoIndex)return;
    disposeDemo();
    if(demoIndex>=0){
      const oldFace=cardRefs[demoIndex]?.firstElementChild;
      oldFace?.querySelector('.wheel-live-demo')?.remove();
      if(oldFace?.querySelector('img'))oldFace.querySelector('img').hidden=false;
    }
    demoIndex=index;
    const face=cardRefs[index]?.firstElementChild;
    if(!face)return;
    const image=face.querySelector('img');
    if(image)image.hidden=true;
    const demo=document.createElement('div');
    demo.className='wheel-live-demo';
    face.prepend(demo);
    disposeDemo=mountIslandDemo(demo,items[index],{compact:true});
  }
  function updateActiveUI(near) {
    showActiveDemo(near);
    stageEl.setAttribute("aria-activedescendant", `works-wheel-${near}`);
    cardRefs.forEach((card, idx) => {
      card.setAttribute("aria-selected", idx === near ? "true" : "false");
    });

    indexButtons.forEach((btn, idx) => {
      if (idx === near) {
        btn.className = "cursor-pointer transition-all duration-200 text-[11px] md:text-xs tracking-wider outline-none text-neutral-900 font-bold block ml-auto scale-105 underline decoration-2 underline-offset-4";
      } else {
        btn.className = "cursor-pointer transition-all duration-200 text-[11px] md:text-xs tracking-wider outline-none text-neutral-400 hover:text-neutral-900 block ml-auto";
      }
    });

    const counter = document.getElementById("works-wheel-counter");
    if (counter) {
      counter.textContent = `${String(near + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
    }

    if (items[near]) {
      titleEl.textContent = items[near].title;
    }
  }

  // Animation Loop (Single rAF pass writing direct DOM transforms)
  let frameId = 0;
  let isRunning = true;
  let mobileVisible = false;
  function wheelInView(){const r=container.getBoundingClientRect();return r.height>0&&r.bottom>-30&&r.top<innerHeight+30;}
  function wakeWheel(){if(isRunning&&!document.hidden&&(pageScroll?wheelInView():mobileVisible)&&!frameId)frameId=requestAnimationFrame(draw);}
  const draw = () => {
    frameId=0;
    if (!isRunning||document.hidden||!(pageScroll?wheelInView():mobileVisible)) return;

    const gap = target - turn;
    if (pageScroll || Math.abs(gap) < 0.0005) {
      turn = target;
    } else {
      turn += gap * (reduced ? 1 : EASE);
    }

    const t = turn;
    const m = clamp(t, 0, 1);
    const pos = Math.max(0, t - 1);

    const { ringR, ringScale, drumR, bow } = currentMetrics;

    if (wheelEl) {
      wheelEl.style.transform = `translateZ(${-m * drumR}px)`;
    }

    for (let i = 0; i < count; i++) {
      const d = i - pos;
      const drumDeg = d * STEP;
      const card = cardRefs[i];
      if (card) {
        card.style.transform = place(
          d * (360 / count),
          drumDeg,
          ringR,
          drumR,
          bow,
          m
        );
        card.style.opacity = m > 0.5 && Math.abs(d) > CULL ? "0" : "1";
        card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
      }
      const face = card ? card.firstElementChild : null;
      if (face) {
        face.style.transform = `scale(${lerp(ringScale, 1, m)})`;
      }
    }

    if (labelEl) labelEl.style.opacity = String(1 - m);
    if (titleEl) titleEl.style.opacity = String(m);

    const near = clamp(Math.round(pos), 0, last);
    if (near !== active) {
      active = near;
      updateActiveUI(near);
    }else if(pageScroll&&demoIndex!==near){showActiveDemo(near);}
    if(Math.abs(target-turn)>.0005)wakeWheel();
  };

  let visibilityObserver=null;
  const syncWheelVisibility=visible=>{mobileVisible=visible;if(visible&&!document.hidden){cardRefs.forEach(card=>{const img=card.querySelector("img");if(img)img.loading="eager"});showActiveDemo(active);wakeWheel();}else{cancelAnimationFrame(frameId);frameId=0;disposeDemo();const face=cardRefs[demoIndex]?.firstElementChild;face?.querySelector(".wheel-live-demo")?.remove();if(face?.querySelector("img"))face.querySelector("img").hidden=false;demoIndex=-1;}};
  if("IntersectionObserver"in window){visibilityObserver=new IntersectionObserver(entries=>syncWheelVisibility(pageScroll?wheelInView():!!entries[0]?.isIntersecting),{rootMargin:"30px"});visibilityObserver.observe(container);}else syncWheelVisibility(true);
  const handleVisibility=()=>syncWheelVisibility(document.hidden?false:wheelInView());document.addEventListener("visibilitychange",handleVisibility);

  return {
    to,
    next: () => to(Math.min(last + 1, Math.round(target) + 1)),
    prev: () => to(Math.max(mobile?1:0, Math.round(target) - 1)),
    getActive: () => active,
    destroy: () => {
      isRunning = false;
      disposeDemo();
      cancelAnimationFrame(frameId);
      ro.disconnect();
      visibilityObserver?.disconnect();
      document.removeEventListener("visibilitychange",handleVisibility);
      stageEl.removeEventListener("wheel", onWheel);
      if(mobile){stageEl.removeEventListener("touchstart",beginTouch);stageEl.removeEventListener("touchmove",moveTouch);stageEl.removeEventListener("touchend",finishTouch);stageEl.removeEventListener("touchcancel",finishTouch);}
      clearTimeout(settlingTimer);
    }
  };
}

