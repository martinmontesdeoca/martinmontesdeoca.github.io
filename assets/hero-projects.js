(() => {
  const showcase = document.querySelector('[data-project-showcase]');
  if (!(showcase instanceof HTMLElement)) return;

  const slides = [...showcase.querySelectorAll('.hero-slide')];
  const dots = [...showcase.querySelectorAll('[data-project-index]')];
  const controls = showcase.querySelector('[data-showcase-controls]');
  const previous = showcase.querySelector('[data-project-previous]');
  const next = showcase.querySelector('[data-project-next]');
  const rotation = showcase.querySelector('[data-project-rotation]');
  const status = showcase.querySelector('[data-project-status]');
  if (slides.length < 2 || dots.length !== slides.length ||
      !(controls instanceof HTMLElement) || !(previous instanceof HTMLButtonElement) ||
      !(next instanceof HTMLButtonElement) || !(rotation instanceof HTMLButtonElement) ||
      !(status instanceof HTMLElement)) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const rotationIntervalMs = 7000;
  let currentIndex = 0;
  let autoRotate = !reducedMotion.matches;
  let pointerInside = false;
  let inViewport = false;
  let pageActive = true;
  let timerId;
  let pointerRotationIntent;

  function clearTimer() {
    window.clearTimeout(timerId);
    timerId = undefined;
  }

  function scheduleRotation() {
    clearTimer();
    rotation.textContent = autoRotate ? 'Pause' : 'Play';
    rotation.setAttribute('aria-label', autoRotate ? 'Pause project rotation' : 'Start project rotation');
    if (!autoRotate || pointerInside || !inViewport || !pageActive || document.hidden) return;
    timerId = window.setTimeout(() => showProject(currentIndex + 1, false), rotationIntervalMs);
  }

  function showProject(index, announce = true) {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => { slide.hidden = slideIndex !== currentIndex; });
    dots.forEach((dot, dotIndex) => {
      if (dotIndex === currentIndex) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    // Automatic changes stay silent; manual navigation announces the new project.
    status.textContent = announce ? slides[currentIndex].querySelector('strong')?.textContent ?? '' : '';
    scheduleRotation();
  }

  function stopRotation() {
    autoRotate = false;
    scheduleRotation();
  }

  previous.addEventListener('click', () => { stopRotation(); showProject(currentIndex - 1); });
  next.addEventListener('click', () => { stopRotation(); showProject(currentIndex + 1); });
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => { stopRotation(); showProject(index); });
  });
  // Pointer focus can stop rotation before click; preserve the action the visitor pressed.
  rotation.addEventListener('pointerdown', () => { pointerRotationIntent = !autoRotate; });
  rotation.addEventListener('pointercancel', () => { pointerRotationIntent = undefined; });
  rotation.addEventListener('click', (event) => {
    autoRotate = event.detail > 0 && pointerRotationIntent !== undefined ? pointerRotationIntent : !autoRotate;
    pointerRotationIntent = undefined;
    scheduleRotation();
  });
  // Focus stops rotation until the visitor explicitly starts it again.
  showcase.addEventListener('focusin', stopRotation);
  showcase.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    pointerInside = true;
    scheduleRotation();
  });
  showcase.addEventListener('pointerleave', () => { pointerInside = false; scheduleRotation(); });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) stopRotation();
  });
  document.addEventListener('visibilitychange', scheduleRotation);

  const observer = new IntersectionObserver((entries) => {
    inViewport = entries.some((entry) => entry.isIntersecting);
    scheduleRotation();
  }, { threshold: 0.1 });

  // Retain controls on back/forward cache restores without leaving timers running.
  window.addEventListener('pagehide', () => { pageActive = false; clearTimer(); observer.disconnect(); });
  window.addEventListener('pageshow', () => { pageActive = true; observer.observe(showcase); scheduleRotation(); });
  controls.hidden = false;
  observer.observe(showcase);
  scheduleRotation();
})();
