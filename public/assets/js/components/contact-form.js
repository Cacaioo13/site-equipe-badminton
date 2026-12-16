/* Componente: Formulário Direto (PF/PJ), FormSubmit e Impressão PDF */
(function (app) {
  function initContactForm(liveStatus) {
    const printBtn = document.getElementById('printProposalBtn');
    printBtn?.addEventListener('click', () => window.print());

    const formatSelect = document.getElementById('fFormato');
    const pjFields = document.getElementById('pjFields');
    const pjInputs = pjFields ? Array.from(pjFields.querySelectorAll('input, select')) : [];
    const asyncForm = document.getElementById('asyncForm');
    const asyncSubmitBtn = document.getElementById('asyncSubmitBtn');
    const asyncCopyBtn = document.getElementById('asyncCopyBtn');
    const formStatus = document.getElementById('formStatus');
    const preselectNotice = document.getElementById('preselectNotice');

    function syncPjFields() {
      if (!formatSelect || !pjFields) return;
      const opt = formatSelect.options[formatSelect.selectedIndex];
      const isPj = opt?.dataset.pj === 'true';
      pjFields.hidden = !isPj;
      pjInputs.forEach((field) => {
        field.disabled = !isPj;
      });
    }

    function preselectFormat(value) {
      if (!formatSelect || !value) return;
      for (let i = 0; i < formatSelect.options.length; i++) {
        if (formatSelect.options[i].value === value) {
          formatSelect.selectedIndex = i;
          break;
        }
      }
      syncPjFields();
    }

    if (formatSelect) {
      const params = new URLSearchParams(window.location.search);
      const requestedFormat = params.get('plano') || params.get('formato');
      if (requestedFormat) {
        preselectFormat(requestedFormat);
        if (preselectNotice) {
          preselectNotice.textContent = `Interesse selecionado: ${formatSelect.value}`;
          preselectNotice.hidden = false;
        }
      } else {
        syncPjFields();
      }
      formatSelect.addEventListener('change', () => {
        syncPjFields();
        if (preselectNotice && !preselectNotice.hidden) {
          preselectNotice.textContent = `Interesse selecionado: ${formatSelect.value}`;
        }
      });
    }

    function getFormValues() {
      const val = (id) => document.getElementById(id)?.value?.trim() || '';
      const fieldVal = (id) => {
        const el = document.getElementById(id);
        return el && !el.disabled ? el.value.trim() : '';
      };
      return {
        nome: val('fNome'),
        retorno: val('fRetorno'),
        formato: document.getElementById('fFormato')?.value || 'Patrocínio / Parceria',
        cnpj: fieldVal('fCnpj'),
        cargo: fieldVal('fCargo'),
        periodo: fieldVal('fPeriodo'),
        msg: val('fMsg')
      };
    }

    asyncForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (window.location.protocol === 'file:') {
        if (formStatus) {
          formStatus.classList.add('is-error');
          formStatus.textContent = 'No arquivo local (file://), o envio automático não é permitido pelo navegador. Use "Copiar texto" ou os canais ao lado.';
        }
        return;
      }

      const vals = getFormValues();
      const btnSpan = asyncSubmitBtn?.querySelector('span');

      if (formStatus) {
        formStatus.classList.remove('is-error');
        formStatus.textContent = 'Enviando mensagem para a AFASV...';
      }
      if (asyncSubmitBtn) asyncSubmitBtn.disabled = true;
      if (btnSpan) btnSpan.textContent = 'Enviando...';

      const data = new FormData(asyncForm);
      data.append('_subject', `[Badminton.ASV] Novo contato: ${vals.formato} — ${vals.nome}`);
      data.append('_template', 'table');
      data.append('_captcha', 'false');

      fetch('https://formsubmit.co/ajax/contatobadmintonafasv@gmail.com', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data
      })
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then(() => {
          asyncForm.reset();
          syncPjFields();
          if (formStatus) {
            formStatus.textContent = 'Mensagem enviada para contatobadmintonafasv@gmail.com. A coordenação retornará em breve.';
          }
          if (liveStatus) liveStatus.textContent = 'Mensagem enviada com sucesso.';
        })
        .catch(() => {
          if (formStatus) {
            formStatus.classList.add('is-error');
            formStatus.textContent = 'Não foi possível enviar direto agora. Use "Copiar texto" ou envie para contatobadmintonafasv@gmail.com.';
          }
        })
        .finally(() => {
          if (asyncSubmitBtn) asyncSubmitBtn.disabled = false;
          if (btnSpan) btnSpan.textContent = 'Enviar mensagem';
        });
    });

    asyncCopyBtn?.addEventListener('click', () => {
      const vals = getFormValues();
      let pjLines = '';
      if (vals.cnpj) pjLines += `CNPJ: ${vals.cnpj}\n`;
      if (vals.cargo) pjLines += `Cargo / área: ${vals.cargo}\n`;
      if (vals.periodo) pjLines += `Período: ${vals.periodo}\n`;

      const fullText =
        `Para: contatobadmintonafasv@gmail.com\n` +
        `Nome / Empresa: ${vals.nome || 'Não informado'}\n` +
        `Contato de retorno: ${vals.retorno || 'Não informado'}\n` +
        `Interesse: ${vals.formato}\n` +
        pjLines +
        `\nMensagem:\n${vals.msg || 'Gostaria de conversar sobre apoio ao Badminton.ASV.'}`;

      if (typeof app.copyText === 'function') {
        app.copyText(fullText, asyncCopyBtn, 'Texto da mensagem', liveStatus);
      }
    });

    return { preselectFormat };
  }

  app.initContactForm = initContactForm;
})(window.BadmintonASV = window.BadmintonASV || {});
