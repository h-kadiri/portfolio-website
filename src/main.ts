import { initSmoothScroll } from './smooth-scroll';
import { initBackground } from './background';
import { initNav, initReveal, initCardSpotlight } from './ui';

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const lenis = prefersReducedMotion ? null : initSmoothScroll();
initBackground({ lenis, reducedMotion: prefersReducedMotion });
initNav();
if (!prefersReducedMotion) initReveal();
initCardSpotlight();
