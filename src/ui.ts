/** Nav: gets a hairline border once the page is scrolled. */
export function initNav(): void {
  const nav = document.querySelector<HTMLElement>('.nav');
  if (!nav) return;
  const update = (): void => {
    nav.classList.toggle('scrolled', window.scrollY > 10);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}
