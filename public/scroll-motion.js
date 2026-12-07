(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches || !('IntersectionObserver' in window)) return;

  const selector = '.featured, #projects .grid > article, #about, #contact';
  const observed = new Set();
  const reveal = (element) => {
    element.dataset.reveal = 'visible';
    observer.unobserve(element);
    observed.delete(element);
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({isIntersecting, target}) => {
      if (isIntersecting) reveal(target);
    });
  }, {threshold: 0.08});

  function mount() {
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return false;
    elements.forEach((element) => {
      // Never hide content that is already visible when the page loads.
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.dataset.reveal = 'pending';
      observer.observe(element);
      observed.add(element);
    });
    document.addEventListener('focusin', (event) => {
      const target = event.target.closest?.('[data-reveal="pending"]');
      if (target) reveal(target);
    });
    preference.addEventListener('change', ({matches}) => {
      if (matches) observed.forEach(reveal);
    });
    return true;
  }

  if (!mount()) {
    const root = document.getElementById('root');
    if (!root) return;
    const onReactMount = new MutationObserver(() => {
      if (mount()) onReactMount.disconnect();
    });
    onReactMount.observe(root, {childList: true, subtree: true});
  }
})();
