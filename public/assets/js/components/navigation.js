/* Componente: Cabeçalho, Menu Mobile e Scrollspy */
export function initNavigation() {
  const hdr = document.getElementById('hdr');
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  const menuIcon = document.getElementById('ico');

  function setMenu(open) {
    if (!nav || !menuBtn || !menuIcon || !hdr) return;
    nav.classList.toggle('open', open);
    hdr.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menuIcon.setAttribute('d', open ? 'M5 5l14 14M19 5L5 19' : 'M3 7h18M3 12h18M3 17h18');
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && hdr && !hdr.contains(e.target)) {
        setMenu(false);
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        menuBtn.focus();
      }
    });
  }

  function clearActiveNav() {
    if (!nav) return;
    nav.querySelectorAll('a.on').forEach((link) => {
      link.classList.remove('on');
      link.removeAttribute('aria-current');
    });
  }

  function onScroll() {
    if (!hdr) return;
    hdr.classList.toggle('solid', window.scrollY > 40);
    if (window.scrollY < 160) clearActiveNav();
  }

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if ('IntersectionObserver' in window) {
    const navLinks = nav ? Array.from(nav.querySelectorAll('a:not(.nav-mobile-cta)')) : [];
    const heroEl = document.getElementById('topo');
    const sections = Array.from(document.querySelectorAll('[data-nav]'));

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target.id === 'topo') {
            clearActiveNav();
            return;
          }
          const targetHash = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            const active = link.getAttribute('href') === targetHash;
            link.classList.toggle('on', active);
            if (active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    if (heroEl) navObserver.observe(heroEl);
    sections.forEach((sec) => navObserver.observe(sec));
  }
}
