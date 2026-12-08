const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Nav: turn solid once the page is scrolled */
const nav = document.querySelector('.nav');
const updateNav = () => nav.classList.toggle('scrolled', window.scrollY > 10);
updateNav();
window.addEventListener('scroll', updateNav, { passive: true });

/* Nav: highlight the link for the section currently in view */
const navLinks = [...document.querySelectorAll('.nav-links a')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) =>
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)
    );
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach((s) => sectionObserver.observe(s));

/* Scroll reveal: fade content up as it enters the viewport */
if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const groups = [
    ['.section-title', 0],
    ['.about-text', 0.1],
    ['.about-photo', 0.2],
    ['.project-card', 0.12],   // staggered
    ['.skill-pill', 0.05],     // staggered
    ['.contact-text', 0.1],
    ['.contact .btn', 0.2],
    ['.social-links', 0.3],
  ];

  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('visible');
      // Drop the stagger delay once revealed so hover effects stay instant
      el.addEventListener('transitionend', () => { el.style.transitionDelay = ''; }, { once: true });
      obs.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  groups.forEach(([selector, step]) => {
    const els = document.querySelectorAll(selector);
    const stagger = els.length > 1;
    els.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${stagger ? i * step : step}s`;
      revealObserver.observe(el);
    });
  });
}

/* Project cards: soft spotlight that follows the cursor */
document.querySelectorAll('.project-card').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});
