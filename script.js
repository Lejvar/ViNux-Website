(() => {
  'use strict';
  const progress = document.getElementById('scroll-line');
  const mockup = document.getElementById('desktopMockup');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function updateScroll() {
    const maximum = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${maximum > 0 ? Math.min(100, window.scrollY / maximum * 100) : 0}%`;
  }
  window.addEventListener('scroll', updateScroll, { passive: true });
  window.addEventListener('resize', updateScroll);
  updateScroll();

  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
    if (mockup) {
      const mockupObserver = new IntersectionObserver((entries, observer) => {
        if (entries[0].isIntersecting) {
          mockup.classList.add('is-visible');
          observer.disconnect();
        }
      }, { threshold: 0.2 });
      mockupObserver.observe(mockup);
    }
  } else {
    document.querySelectorAll('.reveal').forEach(element => element.classList.add('visible'));
    if (mockup) mockup.classList.add('is-visible');
  }

  function closeMenu() {
    mobileNav.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
  }
  menuToggle.addEventListener('click', () => {
    const open = mobileNav.hidden;
    mobileNav.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
})();