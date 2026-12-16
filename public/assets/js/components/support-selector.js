/* Componente: Seletor de Apoio Direto e Pré-preenchimento de Cotas */
(function (app) {
  function initSupportSelector(liveStatus, preselectFormat) {
    const wayButtons = Array.from(document.querySelectorAll('.way-btn'));
    const supportSummary = document.getElementById('supportSummary');
    const supportDetail = document.getElementById('supportDetail');
    const supportWaBtn = document.getElementById('supportWaBtn');
    const supportFormLink = document.getElementById('supportFormLink');
    const nameInput = document.getElementById('fNome');

    if (wayButtons.length && supportSummary && supportDetail && supportWaBtn) {
      wayButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          wayButtons.forEach((other) => {
            const selected = other === btn;
            other.classList.toggle('is-active', selected);
            other.setAttribute('aria-pressed', String(selected));
          });

          const title = btn.dataset.supportTitle || '';
          const detail = btn.dataset.supportDetail || '';
          const waText = btn.dataset.supportWa || '';
          const ctaLabel = btn.dataset.supportCta || 'Combinar pelo WhatsApp';
          const formValue = btn.dataset.supportFormat || '';

          supportSummary.textContent = `Opção selecionada: ${title}`;
          supportDetail.textContent = detail;
          supportWaBtn.href = `https://wa.me/5521980473086?text=${encodeURIComponent(waText)}`;
          const span = supportWaBtn.querySelector('span');
          if (span) span.textContent = ctaLabel;

          if (supportFormLink && formValue) {
            supportFormLink.dataset.selectPlan = formValue;
            supportFormLink.href = `../contato/index.html?plano=${encodeURIComponent(formValue)}`;
          }
          if (liveStatus) {
            liveStatus.textContent = `${title} selecionado para contato.`;
          }
        });
      });
    }

    document.querySelectorAll('[data-select-plan]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const val = trigger.dataset.selectPlan;
        if (val && typeof preselectFormat === 'function') {
          preselectFormat(val);
        }
        if (nameInput) {
          window.setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
        }
      });
    });
  }

  app.initSupportSelector = initSupportSelector;
})(window.BadmintonASV = window.BadmintonASV || {});
