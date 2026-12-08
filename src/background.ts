import type Lenis from 'lenis';

interface BackgroundOptions {
  lenis: Lenis | null;
  reducedMotion: boolean;
}

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
const clamp = (v: number, min: number, max: number): number => Math.min(max, Math.max(min, v));

/**
 * Drives the animated background:
 *  - pointer parallax: the glows drift gently toward the cursor (--px / --py, range -1..1)
 *  - scroll depth: glows shift and the grid fades out as you leave the hero (--sy, range 0..1)
 * The slow ambient drift itself is pure CSS (see .bg-orb in style.css).
 */
export function initBackground({ lenis, reducedMotion }: BackgroundOptions): void {
  const bg = document.querySelector<HTMLElement>('.bg');
  if (!bg || reducedMotion) return;

  // Pointer parallax, eased so it never snaps
  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };
  let rafId: number | null = null;

  const tick = (): void => {
    current.x = lerp(current.x, target.x, 0.05);
    current.y = lerp(current.y, target.y, 0.05);
    bg.style.setProperty('--px', current.x.toFixed(4));
    bg.style.setProperty('--py', current.y.toFixed(4));

    const settled = Math.abs(current.x - target.x) < 0.001 && Math.abs(current.y - target.y) < 0.001;
    rafId = settled ? null : requestAnimationFrame(tick);
  };

  const wake = (): void => {
    if (rafId === null) rafId = requestAnimationFrame(tick);
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
      wake();
    },
    { passive: true },
  );

  document.documentElement.addEventListener('pointerleave', () => {
    target.x = 0;
    target.y = 0;
    wake();
  });

  // Scroll depth (Lenis gives the smoothed position; fall back to native scroll)
  const setScroll = (y: number): void => {
    bg.style.setProperty('--sy', clamp(y / window.innerHeight, 0, 1).toFixed(4));
  };

  if (lenis) {
    lenis.on('scroll', (l: Lenis) => setScroll(l.scroll));
  } else {
    window.addEventListener('scroll', () => setScroll(window.scrollY), { passive: true });
  }
  setScroll(window.scrollY);
}
