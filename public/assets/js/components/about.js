/* Componente: Palco Fotográfico com Pontos Laterais e Ganchos (#equipe) */
(function (app) {
  function initAbout(reducedMotion) {
    const imgEl = document.getElementById('teamSlideImg');
    const frameEl = document.getElementById('teamSwipeArea');
    const countEl = document.getElementById('teamSlideCount');
    const hookEl = document.getElementById('teamSlideHook');
    const captionEl = document.getElementById('teamSlideCaption');
    const prevBtn = document.getElementById('teamPrevBtn');
    const nextBtn = document.getElementById('teamNextBtn');
    const dotBtns = Array.from(document.querySelectorAll('.stage-dot[data-team-slide]'));
    const hookBtns = Array.from(document.querySelectorAll('.hook-btn[data-team-slide]'));

    if (!imgEl || !hookBtns.length) return;

    const slides = hookBtns.map((btn) => ({
      src: btn.dataset.slideSrc || '',
      alt: btn.dataset.slideAlt || '',
      hook: btn.dataset.slideHook || '',
      caption: btn.dataset.slideCaption || ''
    }));

    let currentIndex = 0;
    let fadeTimer = null;
    let touchStartX = 0;
    let touchStartY = 0;

    function goToSlide(index) {
      const nextIndex = (index + slides.length) % slides.length;
      if (nextIndex === currentIndex && imgEl.getAttribute('src') === slides[nextIndex].src) return;
      currentIndex = nextIndex;
      const slide = slides[currentIndex];

      dotBtns.forEach((dot, idx) => {
        const active = idx === currentIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-pressed', String(active));
      });

      hookBtns.forEach((btn, idx) => {
        const active = idx === currentIndex;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      if (countEl) {
        countEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      }
      if (hookEl) hookEl.textContent = slide.hook;
      if (captionEl) captionEl.textContent = slide.caption;

      if (reducedMotion || !frameEl) {
        if (slide.src) imgEl.src = slide.src;
        imgEl.alt = slide.alt;
        return;
      }

      if (fadeTimer) window.clearTimeout(fadeTimer);
      frameEl.classList.add('is-fading');
      fadeTimer = window.setTimeout(() => {
        if (slide.src) imgEl.src = slide.src;
        imgEl.alt = slide.alt;
        frameEl.classList.remove('is-fading');
      }, 130);
    }

    dotBtns.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.dataset.teamSlide || '0', 10);
        goToSlide(idx);
      });
    });

    hookBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.teamSlide || '0', 10);
        goToSlide(idx);
      });
    });

    prevBtn?.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextBtn?.addEventListener('click', () => goToSlide(currentIndex + 1));

    if (frameEl) {
      frameEl.addEventListener('touchstart', (e) => {
        if (!e.changedTouches?.length) return;
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
      }, { passive: true });

      frameEl.addEventListener('touchend', (e) => {
        if (!e.changedTouches?.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          goToSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
        }
      }, { passive: true });
    }
  }

  app.initAbout = initAbout;
})(window.BadmintonASV = window.BadmintonASV || {});
