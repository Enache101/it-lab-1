(() => {
  const banner = document.querySelector('.home-banner');
  const home = banner.closest('section');
  const controls = banner.querySelector('.home-banner-controls');
  const play = controls.querySelector('[data-banner-control="play"]');
  const slideGroup = banner.querySelector('.home-banner-slides');
  const slides = [...slideGroup.children];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(hover: hover)');
  let index = 0;
  let timer;
  let playing = !motion.matches;

  function scheduleRotation() {
    clearTimeout(timer);
    play.textContent = playing ? 'Pause rotation' : 'Start rotation';
    slideGroup.setAttribute('aria-live', playing ? 'off' : 'polite');
    if (playing && !home.hidden && !document.hidden && !(hover.matches && banner.matches(':hover'))) {
      timer = setTimeout(() => showSlide(1), 5500);
    }
  }

  function showSlide(step) {
    slides[index].hidden = true;
    index = (index + step + slides.length) % slides.length;
    slides[index].dataset.direction = step < 0 ? 'previous' : 'next';
    slides[index].hidden = false;
    scheduleRotation();
  }

  play.addEventListener('click', () => {
    playing = !playing;
    scheduleRotation();
  });
  controls.querySelector('[data-banner-control="previous"]').addEventListener('click', () => {
    playing = false;
    showSlide(-1);
  });
  controls.querySelector('[data-banner-control="next"]').addEventListener('click', () => {
    playing = false;
    showSlide(1);
  });

  slideGroup.addEventListener('focusin', () => {
    playing = false;
    scheduleRotation();
  });
  banner.addEventListener('pointerenter', scheduleRotation);
  banner.addEventListener('pointerleave', scheduleRotation);
  document.addEventListener('visibilitychange', scheduleRotation);
  motion.addEventListener('change', () => {
    if (motion.matches) playing = false;
    scheduleRotation();
  });
  new MutationObserver(scheduleRotation).observe(home, { attributeFilter: ['hidden'] });

  controls.hidden = false;
  scheduleRotation();
})();
