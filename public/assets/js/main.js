/* Ponto de entrada ES Module — Orquestra todos os componentes do Badminton.ASV */
import { initNavigation } from './components/navigation.js';
import { initPodium } from './components/podium.js';
import { initGalleryLightbox } from './components/gallery-lightbox.js';
import { initContactForm } from './components/contact-form.js';
import { initSupportSelector } from './components/support-selector.js';
import { initClipboard } from './components/clipboard.js';

const liveStatus = document.getElementById('liveStatus');
const reducedMotion = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

initNavigation();
initPodium(reducedMotion);
initGalleryLightbox(reducedMotion);
const { preselectFormat } = initContactForm(liveStatus);
initSupportSelector(liveStatus, preselectFormat);
initClipboard(liveStatus);
