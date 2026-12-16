/* Componente: Pódio Interativo, Contadores e Gráficos do Balanço 2026 */
(function (app) {
  const PODIUM_DATASETS = {
  historico: {
    total: 82,
    label: 'medalhas no histórico (inclui 42 em 2026)',
    summary: '32 ouros (39%) · 19 pratas (23%) · 31 bronzes (38%)',
    places: {
      1: { count: 32, height: '100%', pct: 39, title: '1º lugar (Ouro)' },
      2: { count: 19, height: '59%', pct: 23, title: '2º lugar (Prata)' },
      3: { count: 31, height: '97%', pct: 38, title: '3º lugar (Bronze)' }
    }
  },
  '2026': {
    total: 42,
    label: 'medalhas conquistadas em 2026',
    summary: '17 ouros (40%) · 7 pratas (17%) · 18 bronzes (43%)',
    places: {
      1: { count: 17, height: '94%', pct: 40, title: '1º lugar (Ouro) em 2026' },
      2: { count: 7, height: '39%', pct: 17, title: '2º lugar (Prata) em 2026' },
      3: { count: 18, height: '100%', pct: 43, title: '3º lugar (Bronze) em 2026' }
    }
  }
};

function animateValue(el, from, to, duration, reducedMotion) {
  if (!el) return;
  if (reducedMotion || from === to) {
    el.textContent = String(to);
    return;
  }
  let start = null;
  function tick(now) {
    if (!start) start = now;
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = String(Math.round(from + (to - from) * eased));
    if (progress < 1) window.requestAnimationFrame(tick);
  }
  window.requestAnimationFrame(tick);
}

function initPodium(reducedMotion) {
  const podium = document.getElementById('podium');
  const resultsSection = document.getElementById('resultados');
  const seasonWrap = document.querySelector('.season-wrap');
  const totalEl = document.getElementById('podiumTotal');
  const totalLabelEl = document.getElementById('podiumTotalLabel');
  const readoutEl = document.getElementById('podiumReadout');
  const switchBtns = Array.from(document.querySelectorAll('[data-podium-view]'));
  const cols = podium ? Array.from(podium.querySelectorAll('.col[data-place]')) : [];

  let activeView = 'historico';
  let selectedPlace = null;

  function renderReadout() {
    if (!readoutEl) return;
    const ds = PODIUM_DATASETS[activeView];
    if (selectedPlace && ds.places[selectedPlace]) {
      const p = ds.places[selectedPlace];
      readoutEl.textContent = `${p.title}: ${p.count} de ${ds.total} medalhas (${p.pct}%)`;
    } else {
      readoutEl.textContent = ds.summary;
    }
  }

  function applyPodiumView(viewKey, animate) {
    const ds = PODIUM_DATASETS[viewKey];
    if (!ds) return;
    activeView = viewKey;
    selectedPlace = null;

    switchBtns.forEach((btn) => {
      const active = btn.dataset.podiumView === viewKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (totalEl) {
      const prev = parseInt(totalEl.textContent, 10) || 0;
      totalEl.dataset.count = String(ds.total);
      animateValue(totalEl, animate ? prev : ds.total, ds.total, 650, reducedMotion);
    }
    if (totalLabelEl) totalLabelEl.textContent = ds.label;

    cols.forEach((col) => {
      col.classList.remove('is-selected');
      const place = col.dataset.place;
      const data = ds.places[place];
      if (!data) return;
      col.style.setProperty('--h', data.height);
      col.setAttribute('aria-label', `${data.title}: ${data.count} medalhas (${data.pct}%)`);
      const numNode = col.querySelector('b');
      if (numNode) {
        const prev = parseInt(numNode.textContent, 10) || 0;
        numNode.dataset.count = String(data.count);
        animateValue(numNode, animate ? prev : data.count, data.count, 650, reducedMotion);
      }
    });

    renderReadout();
  }

  switchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.podiumView;
      if (view && view !== activeView) applyPodiumView(view, true);
    });
  });

  cols.forEach((col) => {
    col.addEventListener('click', () => {
      const place = col.dataset.place;
      selectedPlace = selectedPlace === place ? null : place;
      cols.forEach((other) => other.classList.toggle('is-selected', other.dataset.place === selectedPlace));
      renderReadout();
    });
  });

  if (podium) {
    if (!('IntersectionObserver' in window)) {
      podium.classList.add('in');
    } else {
      let animated = false;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting || animated) return;
            animated = true;
            podium.classList.add('in');
            if (!reducedMotion && resultsSection) {
              animateValue(totalEl, 0, PODIUM_DATASETS[activeView].total, 850, false);
              cols.forEach((col) => {
                const numNode = col.querySelector('b');
                const target = parseInt(numNode?.dataset.count || '0', 10);
                animateValue(numNode, 0, target, 850, false);
              });
            }
            observer.disconnect();
          });
        },
        { threshold: 0.3 }
      );
      observer.observe(podium);
    }
  }

  if (seasonWrap) {
    if (!('IntersectionObserver' in window)) {
      seasonWrap.classList.add('is-visible');
    } else {
      const seasonObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            seasonWrap.classList.add('is-visible');
            seasonObserver.disconnect();
          });
        },
        { threshold: 0.2 }
      );
      seasonObserver.observe(seasonWrap);
    }
  }

  // Abas dos gráficos 2026 (Categoria / Modalidade / Competição)
  const chartTabs = Array.from(document.querySelectorAll('[data-chart-tab]'));
  const chartPanels = Array.from(document.querySelectorAll('.chart-panel'));

  function activateChartTab(tabBtn) {
    const targetId = tabBtn.getAttribute('aria-controls');
    chartTabs.forEach((btn) => {
      const active = btn === tabBtn;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      btn.setAttribute('tabindex', active ? '0' : '-1');
    });
    chartPanels.forEach((panel) => {
      const match = panel.id === targetId;
      panel.hidden = !match;
      panel.classList.toggle('is-active', match);
    });
  }

  chartTabs.forEach((tabBtn, idx) => {
    tabBtn.addEventListener('click', () => activateChartTab(tabBtn));
    tabBtn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
      e.preventDefault();
      let nextIdx = idx;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % chartTabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + chartTabs.length) % chartTabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = chartTabs.length - 1;
      activateChartTab(chartTabs[nextIdx]);
      chartTabs[nextIdx].focus();
    });
  });

  // Gráfico 1: Categorias
  const hbarRows = Array.from(document.querySelectorAll('.hbar-row'));
  const catInsightTitle = document.getElementById('catInsightTitle');
  const catInsightText = document.getElementById('catInsightText');

  function selectCategoryRow(row) {
    hbarRows.forEach((other) => other.classList.toggle('is-selected', other === row));
    const name = row.querySelector('.hbar-name')?.textContent || '';
    const count = row.querySelector('.hbar-val b')?.textContent || '';
    const pct = row.querySelector('.hbar-val small')?.textContent || '';
    if (catInsightTitle) catInsightTitle.textContent = `${name}: ${count} medalhas em 2026 (${pct})`;
    if (catInsightText && row.dataset.detail) catInsightText.textContent = row.dataset.detail;
  }

  hbarRows.forEach((row) => {
    row.addEventListener('click', () => selectCategoryRow(row));
    row.addEventListener('mouseenter', () => selectCategoryRow(row));
    row.addEventListener('focus', () => selectCategoryRow(row));
  });

  // Gráfico 2: Donut de Modalidades
  const donutSegs = Array.from(document.querySelectorAll('.donut-seg[data-mod-index]'));
  const legendRows = Array.from(document.querySelectorAll('.legend-row[data-mod-index]'));
  const donutNum = document.getElementById('donutNum');
  const donutLabel = document.getElementById('donutLabel');
  const modInsightText = document.getElementById('modInsightText');

  function selectModality(indexStr) {
    const targetRow = legendRows.find((r) => r.dataset.modIndex === indexStr);
    if (!targetRow) return;
    donutSegs.forEach((seg) => seg.classList.toggle('is-active', seg.dataset.modIndex === indexStr));
    legendRows.forEach((row) => row.classList.toggle('is-active', row.dataset.modIndex === indexStr));
    if (donutNum && targetRow.dataset.modNum) donutNum.textContent = targetRow.dataset.modNum;
    if (donutLabel && targetRow.dataset.modLabel) donutLabel.textContent = targetRow.dataset.modLabel;
    if (modInsightText && targetRow.dataset.modDesc) modInsightText.textContent = targetRow.dataset.modDesc;
  }

  [...donutSegs, ...legendRows].forEach((node) => {
    const idx = node.dataset.modIndex;
    node.addEventListener('click', () => selectModality(idx));
    node.addEventListener('mouseenter', () => selectModality(idx));
    node.addEventListener('focus', () => selectModality(idx));
  });

  // Gráfico 3: Competições
  const stackSegs = Array.from(document.querySelectorAll('.stack-seg[data-comp-index]'));
  const compCards = Array.from(document.querySelectorAll('.comp-card[data-comp-index]'));
  const compInsightText = document.getElementById('compInsightText');

  function selectCompetition(indexStr) {
    const targetCard = compCards.find((c) => c.dataset.compIndex === indexStr);
    if (!targetCard) return;
    stackSegs.forEach((seg) => seg.classList.toggle('is-active', seg.dataset.compIndex === indexStr));
    compCards.forEach((card) => card.classList.toggle('is-active', card.dataset.compIndex === indexStr));
    if (compInsightText && targetCard.dataset.compDesc) compInsightText.textContent = targetCard.dataset.compDesc;
  }

    [...stackSegs, ...compCards].forEach((node) => {
      const idx = node.dataset.compIndex;
      node.addEventListener('click', () => selectCompetition(idx));
      node.addEventListener('mouseenter', () => selectCompetition(idx));
      node.addEventListener('focus', () => selectCompetition(idx));
    });
  }

  app.initPodium = initPodium;
})(window.BadmintonASV = window.BadmintonASV || {});
