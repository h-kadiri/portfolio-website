import type Lenis from 'lenis';

/**
 * Project popups: an element with data-dialog="id" opens <dialog id="id"> as a modal.
 * Closes with the × button, Escape (built into <dialog>) or a click on the backdrop.
 */
export function initProjectDialogs(lenis: Lenis | null): void {
  for (const trigger of document.querySelectorAll<HTMLElement>('[data-dialog]')) {
    const dialog = document.getElementById(trigger.dataset.dialog ?? '');
    if (!(dialog instanceof HTMLDialogElement)) continue;

    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      dialog.showModal();
      lenis?.stop(); // keep the page behind from scrolling
    });
  }

  for (const dialog of document.querySelectorAll<HTMLDialogElement>('dialog.project-dialog')) {
    dialog.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
    // The dialog box itself has no padding, so a click that lands on it (not its content) is the backdrop.
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => lenis?.start());
  }
}
