export function initSceneSlider() {
  const pathName = new URL(location.href).pathname;
  const pathNameWithoutSlide = pathName.split('/').slice(0, -2).join('/');
  const slide = pathName.split('/')[pathName.split('/').length - 2];
  const lengthElement = document.getElementById('controls');
  const length = lengthElement?.getAttribute('length');
  const nextButton = document.getElementById('next-button');
  const prevButton = document.getElementById('prev-button');
  const heading = document.getElementById('scene-heading');
  const pageIndicator = document.getElementById('scene-page');
  const pageIndicatorNumber = document.getElementById('scene-page-number');

  const SWIPE_MIN_DISTANCE = 48;
  const SWIPE_MIN_FLICK_DISTANCE = 24;
  const SWIPE_MIN_VELOCITY = 0.4;
  const HORIZONTAL_DOMINANCE_RATIO = 1.2;
  const EDGE_GUARD = 24;

  const layout = document.getElementById('scene-layout');
  const swipeTarget = layout || document.querySelector('scene-viewer') || document.body;

  swipeTarget.style.touchAction = 'pan-y';

  let interacted = false;

  function revealHeadingOnInteraction() {
    if (interacted) return;
    interacted = true;
    if (heading?.classList.contains('sr-only')) {
      heading.classList.remove('sr-only');
    }
    heading?.focus();
  }

  function handleKeydown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const key = event.key;
    if (key === 'ArrowLeft' && prevButton?.getAttribute('href')) {
      window.location.href = prevButton.getAttribute('href');
    } else if (key === 'ArrowRight' && nextButton?.getAttribute('href')) {
      window.location.href = nextButton.getAttribute('href');
    } else if (key === 'Home') {
      window.location.href = `${pathNameWithoutSlide}/1/`;
    } else if (key === 'End' && length) {
      window.location.href = `${pathNameWithoutSlide}/${Number(length)}/`;
    }
    revealHeadingOnInteraction();
  }

  let gesture = null;

  swipeTarget.addEventListener('pointerdown', (e) => {
    const nearEdge = e.clientX < EDGE_GUARD || e.clientX > window.innerWidth - EDGE_GUARD;
    if (e.pointerType === 'mouse' || !e.isPrimary || nearEdge || e.target.closest('a')) {
      gesture = null;
      return;
    }
    gesture = { id: e.pointerId, x: e.clientX, y: e.clientY, time: e.timeStamp };
  }, { passive: true });

  swipeTarget.addEventListener('pointerup', (e) => {
    if (!gesture || e.pointerId !== gesture.id) return;
    const dx = e.clientX - gesture.x;
    const dy = e.clientY - gesture.y;
    const elapsed = e.timeStamp - gesture.time || 1;
    gesture = null;

    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    const isSwipe =
      absX > absY * HORIZONTAL_DOMINANCE_RATIO &&
      (absX >= SWIPE_MIN_DISTANCE ||
        (absX >= SWIPE_MIN_FLICK_DISTANCE && absX / elapsed >= SWIPE_MIN_VELOCITY));

    if (isSwipe) {
      const href = (dx < 0 ? nextButton : prevButton)?.getAttribute('href');
      if (href) window.location.href = href;
    }
  }, { passive: true });

  swipeTarget.addEventListener('pointercancel', () => {
    gesture = null;
  }, { passive: true });
  document.addEventListener('keydown', handleKeydown);
  document.addEventListener('pointerdown', revealHeadingOnInteraction, { passive: true });
  document.addEventListener('click', revealHeadingOnInteraction, { passive: true });

  if (prevButton && slide === '1') {
    prevButton.style.visibility = 'hidden';
    prevButton.setAttribute('aria-disabled', 'true');
  } else if (prevButton) {
    prevButton.style.visibility = 'visible';
    prevButton.setAttribute('href', `${pathNameWithoutSlide}/${Number(slide) - 1}/`);
    prevButton.removeAttribute('aria-disabled');
  }

  if (nextButton && Number(slide) < Number(length)) {
    nextButton.style.visibility = 'visible';
    nextButton.setAttribute('href', `${pathNameWithoutSlide}/${Number(slide) + 1}/`);
    nextButton.removeAttribute('aria-disabled');
  } else if (nextButton) {
    nextButton.removeAttribute('href');
    nextButton.style.visibility = 'hidden';
    nextButton.setAttribute('aria-disabled', 'true');
  }

  // Update page indicator text and accessible label
  if (pageIndicatorNumber && length) {
    pageIndicatorNumber.textContent = `${Number(slide)} / ${Number(length)}`;
  }
  if (pageIndicator && length) {
    const lang = (document.documentElement.lang || 'en').toLowerCase();
    const templates = {
      en: 'Page {{current}} of {{total}}',
      es: 'Página {{current}} de {{total}}'
    };
    const template = templates[lang] || templates.en;
    const ariaText = template
      .replace('{{current}}', String(Number(slide)))
      .replace('{{total}}', String(Number(length)));
    pageIndicator.setAttribute('aria-label', ariaText);
  }
}