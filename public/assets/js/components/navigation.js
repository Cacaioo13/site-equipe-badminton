/* Componente: Cabeçalho, Menu Mobile, Página Ativa e Scrollspy */
(function (app) {
  function normalizePath(pathname) {
    const clean = pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '');
    return clean || '/';
  }

  function initNavigation() {
    const hdr = document.getElementById('hdr');
    const nav = document.getElementById('nav');
    const menuBtn = document.getElementById('menuBtn');
    const menuIcon = document.getElementById('ico');
    const isSubpage = Boolean(hdr?.classList.contains('is-subpage'));
    const isHomePage = Boolean(document.getElementById('topo'));
    const currentPath = normalizePath(window.location.pathname);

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

    const navLinks = nav ? Array.from(nav.querySelectorAll('a:not(.nav-mobile-cta)')) : [];

    if (!isHomePage) {
      navLinks.forEach((link) => {
        const url = new URL(link.href);
        const linkPath = normalizePath(url.pathname);
        const active = !url.hash && linkPath === currentPath;
        link.classList.toggle('on', active);
        if (active) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
    }

    function clearActiveHashNav() {
      if (!isHomePage || !nav) return;
      navLinks.forEach((link) => {
        link.classList.remove('on');
        link.removeAttribute('aria-current');
      });
    }

    function onScroll() {
      if (!hdr) return;
      hdr.classList.toggle('solid', isSubpage || window.scrollY > 40);
      if (isHomePage && window.scrollY < 160) clearActiveHashNav();
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (isHomePage && 'IntersectionObserver' in window) {
      const heroEl = document.getElementById('topo');
      const sections = Array.from(document.querySelectorAll('[data-nav]'));

      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            if (entry.target.id === 'topo') {
              clearActiveHashNav();
              return;
            }
            const targetHash = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              const url = new URL(link.href);
              const active = normalizePath(url.pathname) === currentPath && url.hash === targetHash;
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

  app.initNavigation = initNavigation;
})(window.BadmintonASV = window.BadmintonASV || {});
