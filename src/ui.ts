/** Nav: turns solid once scrolled, and highlights the section in view. */
export function initNav(): void {
  const nav = document.querySelector<HTMLElement>('.nav');
  if (nav) {
    const update = (): void => {
      nav.classList.toggle('scrolled', window.scrollY > 10);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  const links = [...document.querySelectorAll<HTMLAnchorElement>('.nav-links a')];
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const link of links) {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        }
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s));
}

/** Fade content up as it enters the viewport; groups with several items are staggered. */
export function initReveal(): void {
  const groups: ReadonlyArray<[selector: string, step: number]> = [
    ['.section-title', 0],
    ['.exp-card', 0.1],
    ['.project-card', 0.1],
    ['.skill-group', 0.1],
    ['.social-links a', 0.06],
  ];

  const observer = new IntersectionObserver(
    (entries, obs) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('visible');
        // Drop the stagger delay once revealed so hover effects stay instant
        el.addEventListener('transitionend', () => { el.style.transitionDelay = ''; }, { once: true });
        obs.unobserve(el);
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
  );

  for (const [selector, step] of groups) {
    const els = document.querySelectorAll<HTMLElement>(selector);
    const stagger = els.length > 1;
    els.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${stagger ? i * step : step}s`;
      observer.observe(el);
    });
  }
}

/** Cards: soft spotlight that follows the cursor. */
export function initCardSpotlight(): void {
  document.querySelectorAll<HTMLElement>('.exp-card, .project-card, .cert-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}
