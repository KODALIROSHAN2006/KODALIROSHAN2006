// ScrollExpandMedia Vanilla JS Component - Zero Lag & High Performance 60/120 FPS
export function initScrollExpandMedia() {
  const section = document.getElementById('about');
  if (!section) return;
  if (innerWidth < 768) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const bgImg = document.getElementById('sem-bg-img');
  const mediaContainer = document.getElementById('sem-media-container');
  const mediaImg = document.getElementById('sem-media-img');
  const mediaBlur = document.getElementById('sem-media-blur');
  const mediaOverlay = document.getElementById('sem-media-overlay');
  const titleFirst = document.getElementById('sem-title-first');
  const titleRest = document.getElementById('sem-title-rest');
  const dateTag = document.getElementById('sem-date');
  const scrollPrompt = document.getElementById('sem-scroll-prompt');
  const mediaContent = document.getElementById('sem-media-content');

  const ASPECT_RATIO = 1200 / 675; // 16:9 approved artwork

  let isMobile = window.innerWidth < 768;
  window.addEventListener('resize', () => {
    isMobile = window.innerWidth < 768;
    renderFrame();
  }, { passive: true });

  let rafScheduled = false;
  let inRange = true;
  let lastFrameKey = '';
  // Reuse normalized style values to avoid needless layout and paint invalidation.
  const previousStyles = new WeakMap();
  function setStyle(el, key, value) {
    let cache = previousStyles.get(el);
    if (!cache) previousStyles.set(el, cache = {});
    if (cache[key] === value) return;
    cache[key] = value;
    el.style[key] = value;
  }
  if (mediaContainer) mediaContainer.style.contain = 'layout paint';

  // Keep the source artwork at a stable aspect ratio and let the compositor
  // scale/crop it, rather than asking the SVG renderer to re-rasterize it at
  // every intermediate card width and height.
  const imageLayers = [mediaImg, mediaBlur].filter(Boolean);
  const originalLayerStyles = imageLayers.map(el => ({
    position: el.style.position, left: el.style.left, top: el.style.top,
    width: el.style.width, height: el.style.height, maxWidth: el.style.maxWidth,
    maxHeight: el.style.maxHeight, transform: el.style.transform,
    willChange: el.style.willChange, filter: el.style.filter
  }));
  function updateArtworkLayers(currentW, currentH, endW) {
    if (isMobile) {
      imageLayers.forEach((el, i) => {
        Object.entries(originalLayerStyles[i]).forEach(([key, value]) => setStyle(el, key, value));
      });
      return;
    }
    const layerW = Math.max(1200, Math.ceil(endW));
    const layerH = layerW / ASPECT_RATIO;
    // The card is border-box and the responsive max-height is 85vh.
    const visibleW = Math.max(1, Math.min(currentW, window.innerWidth * .95) - 2);
    const visibleH = Math.max(1, Math.min(currentH, window.innerHeight * .85) - 2);
    const scale = Math.max(visibleW / layerW, visibleH / layerH);
    const closedScale = Math.max(298 / layerW, (Math.min(400, window.innerHeight * .85) - 2) / layerH);
    for (const el of imageLayers) {
      const blurred = el === mediaBlur;
      setStyle(el, 'position', 'absolute');
      setStyle(el, 'left', '50%');
      setStyle(el, 'top', '50%');
      setStyle(el, 'maxWidth', 'none');
      setStyle(el, 'maxHeight', 'none');
      setStyle(el, 'width', layerW + 'px');
      setStyle(el, 'height', layerH + 'px');
      setStyle(el, 'willChange', 'transform');
      setStyle(el, 'transform', `translate(-50%, -50%) scale(${(scale * (blurred ? 1.08 : 1)).toFixed(6)}) translateZ(0)`);
      // A stable blur at the closed-card scale is cached on the fixed layer.
      // Its original opacity fade is still applied by applyFrame.
      if (blurred) setStyle(el, 'filter', `blur(${(18 / Math.max(closedScale, .01)).toFixed(2)}px)`);
    }
  }
  for (const el of imageLayers) el.decode?.().catch(() => {});

  function applyFrame(progress) {
    const frameKey = `${progress.toFixed(5)}:${window.innerWidth}:${window.innerHeight}:${isMobile}`;
    if (frameKey === lastFrameKey) return;
    lastFrameKey = frameKey;
    // Initial closed shape: exact 300px x 400px as before
    const startW = isMobile ? 280 : 300;
    const startH = isMobile ? 360 : 400;

    // Fully expanded size matching the image aspect ratio (1200 / 675)
    const maxWByViewport = window.innerWidth * 0.94;
    const maxWByHeight = (window.innerHeight * 0.86) * ASPECT_RATIO;
    const endW = Math.min(maxWByViewport, maxWByHeight);
    const endH = endW / ASPECT_RATIO;

    const currentW = startW + progress * (endW - startW);
    const currentH = startH + progress * (endH - startH);
    updateArtworkLayers(currentW, currentH, endW);
    const textTranslateX = (progress * (isMobile ? 180 : 150)).toFixed(1);

    // Hardware accelerated unblur: smoothly fades out the pre-blurred layer
    if (mediaBlur) {
      if (progress < 0.45) {
        setStyle(mediaBlur, 'visibility', 'visible');
        setStyle(mediaBlur, 'opacity', Math.max(0, 1 - progress * 2.3).toFixed(3));
      } else {
        setStyle(mediaBlur, 'opacity', '0');
        setStyle(mediaBlur, 'visibility', 'hidden');
      }
    }

    // Media container sizing: direct 1:1 hardware composited size update
    if (mediaContainer) {
      setStyle(mediaContainer, 'width', `${currentW.toFixed(1)}px`);
      setStyle(mediaContainer, 'height', `${currentH.toFixed(1)}px`);
      const borderOpacity = (0.1 + (1 - progress) * 0.25).toFixed(2);
      setStyle(mediaContainer, 'borderColor', `rgba(255, 255, 255, ${borderOpacity})`);
    }

    // Background ambient image fade
    if (bgImg) {
      setStyle(bgImg, 'opacity', Math.max(0, 1 - progress * 1.3).toFixed(3));
    }

    // Media overlay contrast
    if (mediaOverlay) {
      setStyle(mediaOverlay, 'opacity', Math.max(0.3, 0.8 - progress * 0.4).toFixed(3));
    }

    // Title words translate outward and fade
    const titleOpacity = Math.max(0, 1 - progress * 1.6).toFixed(3);
    if (titleFirst) {
      setStyle(titleFirst, 'transform', `translateX(-${textTranslateX}vw) translateZ(0)`);
      setStyle(titleFirst, 'opacity', titleOpacity);
    }
    if (titleRest) {
      setStyle(titleRest, 'transform', `translateX(${textTranslateX}vw) translateZ(0)`);
      setStyle(titleRest, 'opacity', titleOpacity);
    }

    // Subtitles translate outward and fade quickly
    const subOpacity = Math.max(0, 1 - progress * 2.8).toFixed(3);
    if (dateTag) {
      setStyle(dateTag, 'transform', `translateX(-${textTranslateX}vw)`);
      setStyle(dateTag, 'opacity', subOpacity);
    }
    if (scrollPrompt) {
      setStyle(scrollPrompt, 'transform', `translateX(${textTranslateX}vw)`);
      setStyle(scrollPrompt, 'opacity', subOpacity);
    }

    // Content reveals smoothly as media finishes expanding
    if (mediaContent) {
      // Avoid layout of and GPU work for completely hidden text/controls.
      setStyle(mediaContent, 'contentVisibility', !isMobile && progress < 0.75 ? 'hidden' : 'visible');
      if (progress >= 0.85) {
        const contentFade = Math.min(1, (progress - 0.85) / 0.15);
        setStyle(mediaContent, 'opacity', contentFade.toFixed(3));
        setStyle(mediaContent, 'pointerEvents', contentFade > 0.5 ? 'auto' : 'none');
        setStyle(mediaContent, 'transform', `translateY(${((1 - contentFade) * 12).toFixed(1)}px)`);
      } else {
        setStyle(mediaContent, 'opacity', '0');
        setStyle(mediaContent, 'pointerEvents', 'none');
        setStyle(mediaContent, 'transform', 'translateY(15px)');
      }
    }
  }

  function renderFrame() {
    rafScheduled = false;
    const rect = section.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const totalDist = Math.round(rect.height) - windowHeight;

    if (totalDist <= 0) return;

    const scrolled = -rect.top;
    let target = 0;
    if (scrolled > 0) {
      const rawRatio = scrolled / totalDist;
      // Complete expansion smoothly near the end of track so next section transitions immediately
      target = Math.min(Math.max(rawRatio / 0.90, 0), 1);
    }

    applyFrame(target);
  }

  function scheduleFrame() {
    if (!rafScheduled) {
      rafScheduled = true;
      requestAnimationFrame(renderFrame);
    }
  }

  function onScroll() {
    if (inRange) scheduleFrame();
  }

  // Only evaluate the expanding card while its scroll track is near the viewport.
  // One final frame on exit preserves the exact closed/expanded endpoint.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      inRange = entries[0]?.isIntersecting ?? true;
      scheduleFrame();
    }, { rootMargin: '160px 0px' });
    observer.observe(section);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  renderFrame();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initScrollExpandMedia);
} else {
  initScrollExpandMedia();
}

