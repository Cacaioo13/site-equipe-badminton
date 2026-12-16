/* Ponto de entrada — Orquestra todos os componentes carregados na página */
(function (app) {
  const liveStatus = document.getElementById('liveStatus');
  const reducedMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  if (typeof app.initNavigation === 'function') app.initNavigation();
  if (typeof app.initPodium === 'function') app.initPodium(reducedMotion);
  if (typeof app.initAbout === 'function') app.initAbout(reducedMotion);
  if (typeof app.initGalleryLightbox === 'function') app.initGalleryLightbox(reducedMotion);

  const formApi = typeof app.initContactForm === 'function' ? app.initContactForm(liveStatus) : {};
  if (typeof app.initSupportSelector === 'function') app.initSupportSelector(liveStatus, formApi?.preselectFormat);
  if (typeof app.initClipboard === 'function') app.initClipboard(liveStatus);
})(window.BadmintonASV = window.BadmintonASV || {});
