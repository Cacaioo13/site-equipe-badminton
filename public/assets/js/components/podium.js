/* Componente: Animação do Pódio e Contadores */
function animateCounters(scope) {
  const nodes = Array.from(scope.querySelectorAll('[data-count]'));
  const duration = 850;
  let start = null;

  function tick(now) {
    if (!start) start = now;
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    nodes.forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      if (!Number.isNaN(target)) {
        el.textContent = String(Math.round(target * eased));
      }
    });
    if (progress < 1) window.requestAnimationFrame(tick);
  }

  window.requestAnimationFrame(tick);
}

export function initPodium(reducedMotion) {
  const podium = document.getElementById('podium');
  const resultsSection = document.getElementById('resultados');
  if (!podium) return;

  if (!('IntersectionObserver' in window)) {
    podium.classList.add('in');
    return;
  }

  let animated = false;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || animated) return;
        animated = true;
        podium.classList.add('in');
        if (!reducedMotion && resultsSection) animateCounters(resultsSection);
        observer.disconnect();
      });
    },
    { threshold: 0.35 }
  );

  observer.observe(podium);
}
