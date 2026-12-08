import Lenis from 'lenis';

/** Inertia-based smooth scrolling, including in-page anchor links. */
export function initSmoothScroll(): Lenis {
  const lenis = new Lenis({
    autoRaf: true,
    lerp: 0.085, // lower = floatier, higher = snappier
    wheelMultiplier: 1,
  });

  const nav = document.querySelector<HTMLElement>('.nav');

  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;

    const hash = link.getAttribute('href') ?? '';
    if (hash === '#') return; // placeholder links: leave alone

    const target = document.querySelector<HTMLElement>(hash);
    if (!target) return;

    event.preventDefault();
    lenis.scrollTo(target, {
      offset: -(nav?.offsetHeight ?? 0),
      duration: 1.4,
      easing: (t) => 1 - Math.pow(1 - t, 4), // easeOutQuart
    });
    history.replaceState(null, '', hash);
  });

  return lenis;
}
