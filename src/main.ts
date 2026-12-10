import { initSmoothScroll } from './smooth-scroll';
import { initNav } from './ui';
import { initI18n } from './i18n';
import { initProjectDialogs } from './dialog';

initI18n();

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const lenis = prefersReducedMotion ? null : initSmoothScroll();
initNav();
initProjectDialogs(lenis);

const footerYear = document.getElementById('footer-year');
if (footerYear) footerYear.textContent = String(new Date().getFullYear());
