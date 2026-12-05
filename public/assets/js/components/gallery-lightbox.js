/* Componente: Lightbox da Galeria com Miniaturas em Janela e Swipe */
import { ALBUM_ITEMS } from '../data/album.js';

export function initGalleryLightbox(reducedMotion) {
  const lightbox = document.getElementById('lightbox');
  const triggers = Array.from(document.querySelectorAll('.mos-trigger'));
  const openAlbumBtn = document.getElementById('openAlbumBtn');
  const lbMedia = document.getElementById('lbMedia');
  const lbCap = document.getElementById('lbCap');
  const lbCredit = document.getElementById('lbCredit');
  const lbCount = document.getElementById('lbCount');
  const lbThumbs = document.getElementById('lbThumbs');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbClose = document.getElementById('lbClose');

  let currentIndex = 0;
  let lastFocused = null;
  let thumbsBuilt = false;
  let touchStartX = 0;
  let touchStartY = 0;

  const albumItems = ALBUM_ITEMS.length
    ? ALBUM_ITEMS
    : triggers.map((btn) => {
        const img = btn.querySelector('img');
        return {
          src: img ? (img.currentSrc || img.src) : '',
          alt: img ? img.alt : '',
          credit: 'Marcos Samerson'
        };
      });

  if (openAlbumBtn && albumItems.length) {
    const albumSpan = openAlbumBtn.querySelector('span');
    if (albumSpan) albumSpan.textContent = `Ver álbum completo (${albumItems.length} fotos)`;
  }

  function buildThumbs() {
    if (thumbsBuilt || !lbThumbs || !albumItems.length) return;
    thumbsBuilt = true;
    albumItems.forEach((item, idx) => {
      const thumbBtn = document.createElement('button');
      thumbBtn.type = 'button';
      thumbBtn.className = 'lightbox-thumb';
      thumbBtn.setAttribute('aria-label', `Ir para foto ${idx + 1} de ${albumItems.length}`);
      thumbBtn.textContent = String(idx + 1);
      thumbBtn.addEventListener('click', () => showSlide(idx));
      lbThumbs.appendChild(thumbBtn);
    });
  }

  function loadThumbWindow(centerIdx) {
    if (!lbThumbs || !albumItems.length) return;
    const thumbNodes = lbThumbs.querySelectorAll('.lightbox-thumb');
    const total = albumItems.length;
    for (let offset = -2; offset <= 2; offset++) {
      const idx = (centerIdx + offset + total) % total;
      const btn = thumbNodes[idx];
      if (!btn || btn.dataset.loaded === 'true') continue;
      btn.dataset.loaded = 'true';
      btn.textContent = '';
      const thumbImg = document.createElement('img');
      thumbImg.src = albumItems[idx].src;
      thumbImg.alt = '';
      thumbImg.decoding = 'async';
      btn.appendChild(thumbImg);
    }
  }

  function showSlide(index) {
    if (!albumItems.length || !lbMedia || !lbCap || !lbCount) return;
    buildThumbs();
    currentIndex = (index + albumItems.length) % albumItems.length;
    loadThumbWindow(currentIndex);

    const item = albumItems[currentIndex];
    let lbImg = lbMedia.querySelector('img');
    if (!lbImg) {
      lbImg = document.createElement('img');
      lbMedia.appendChild(lbImg);
    }
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCap.textContent = item.alt;
    if (lbCredit) lbCredit.textContent = item.credit ? `Fotografia: ${item.credit}` : '';
    lbCount.textContent = `${currentIndex + 1} / ${albumItems.length}`;

    if (lbThumbs) {
      lbThumbs.querySelectorAll('.lightbox-thumb').forEach((node, idx) => {
        const active = idx === currentIndex;
        node.classList.toggle('is-active', active);
        if (active) {
          node.setAttribute('aria-current', 'true');
          node.scrollIntoView?.({
            behavior: reducedMotion ? 'auto' : 'smooth',
            inline: 'center',
            block: 'nearest'
          });
        } else {
          node.removeAttribute('aria-current');
        }
      });
    }
  }

  function openLightboxAt(index, opener) {
    if (!lightbox || typeof lightbox.showModal !== 'function' || !albumItems.length) return;
    lastFocused = opener || null;
    showSlide(index);
    lightbox.showModal();
    lbClose?.focus();
  }

  if (!lightbox || typeof lightbox.showModal !== 'function' || !albumItems.length) return;

  triggers.forEach((btn, idx) => {
    btn.addEventListener('click', () => openLightboxAt(idx, btn));
  });
  openAlbumBtn?.addEventListener('click', () => openLightboxAt(0, openAlbumBtn));
  lbPrev?.addEventListener('click', () => showSlide(currentIndex - 1));
  lbNext?.addEventListener('click', () => showSlide(currentIndex + 1));
  lbClose?.addEventListener('click', () => lightbox.close());

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  lightbox.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      showSlide(currentIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      showSlide(currentIndex + 1);
    }
  });

  if (lbMedia) {
    lbMedia.addEventListener('touchstart', (e) => {
      if (!e.changedTouches?.length) return;
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });

    lbMedia.addEventListener('touchend', (e) => {
      if (!e.changedTouches?.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        showSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    }, { passive: true });
  }

  lightbox.addEventListener('close', () => {
    lastFocused?.focus?.();
  });
}
