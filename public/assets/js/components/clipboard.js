/* Componente: Cópia para área de transferência com retorno acessível */
(function (app) {
  function fallbackCopy(text, onDone) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      onDone();
    } catch {
      // Falha silenciosa se área de transferência estiver bloqueada
    }
    document.body.removeChild(area);
  }

  function copyText(text, btn, label, liveStatus) {
    function markCopied() {
      const original = btn.dataset.originalText || btn.textContent;
      btn.dataset.originalText = original;
      btn.textContent = 'Copiado!';
      btn.classList.add('copied');
      if (liveStatus) {
        liveStatus.textContent = `${label} copiado para a área de transferência.`;
      }
      window.setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove('copied');
      }, 2200);
    }

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => {
        fallbackCopy(text, markCopied);
      });
    } else {
      fallbackCopy(text, markCopied);
    }
  }

  function initClipboard(liveStatus) {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const text = btn.dataset.copy;
        const label = btn.dataset.copyLabel || 'Informação';
        if (text) copyText(text, btn, label, liveStatus);
      });
    });
  }

  app.copyText = copyText;
  app.initClipboard = initClipboard;
})(window.BadmintonASV = window.BadmintonASV || {});
