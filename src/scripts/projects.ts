let activeDialog: HTMLDialogElement | null = null;
let lastTrigger: HTMLElement | null = null;
document.querySelectorAll<HTMLButtonElement>('[data-open-project]').forEach(button => {
  button.addEventListener('click', () => {
    const dialog = document.getElementById('project-' + button.dataset.openProject);
    if (!(dialog instanceof HTMLDialogElement)) return;
    lastTrigger = button;
    activeDialog = dialog;
    dialog.showModal();
    dialog.querySelector('video')?.play().catch(() => { /* Controls are there to start it by hand. */ });
    dialog.scrollTop = 0;
    document.documentElement.classList.add('dialog-open');
  });
});
document.querySelectorAll<HTMLDialogElement>('.project-dialog').forEach(dialog => {
  dialog.querySelectorAll<HTMLButtonElement>('[data-close-project]').forEach(button => button.addEventListener('click', () => dialog.close()));
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    dialog.querySelector('video')?.pause();
    document.documentElement.classList.remove('dialog-open');
    activeDialog = null;
    lastTrigger?.focus({ preventScroll: true });
  });
});
window.addEventListener('pagehide', () => activeDialog?.close());
export {};
