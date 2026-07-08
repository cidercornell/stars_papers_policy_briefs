(() => {
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  document.querySelectorAll('[data-js="c-accordion"] .c-accordion__header').forEach((header) => {
    header.addEventListener('click', () => {
      const row = header.closest('.c-accordion__row');
      const panel = row?.querySelector('.c-accordion__content');
      if (!row || !panel) return;

      const expanded = header.getAttribute('aria-expanded') === 'true';
      header.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      header.setAttribute('aria-selected', expanded ? 'false' : 'true');
      panel.setAttribute('aria-hidden', expanded ? 'true' : 'false');
      row.classList.toggle('active', !expanded);
    });
  });

  const topBtn = document.querySelector('[data-js="scroll-to-top"]');
  if (topBtn) {
    const updateTop = () => topBtn.classList.toggle('is-visible', window.scrollY > 400);
    window.addEventListener('scroll', updateTop, { passive: true });
    updateTop();
    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: motionQuery.matches ? 'auto' : 'smooth' });
    });
  }
})();
