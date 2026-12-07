// Mouse drag-to-scroll for the photo strip, and the click-to-enlarge lightbox.
const strip = document.querySelector<HTMLElement>('[data-gallery]');
const lightbox = document.querySelector<HTMLDialogElement>('#lightbox');
const DRAG_START = 6;
let press: { x: number; scroll: number } | undefined;
let dragged = false;

strip?.addEventListener('pointerdown', event => {
  dragged = false;
  // Touch screens already scroll the strip natively.
  if (event.pointerType === 'mouse' && event.button === 0) press = { x: event.clientX, scroll: strip.scrollLeft };
});

addEventListener('pointermove', event => {
  if (!press || !strip) return;
  const distance = event.clientX - press.x;
  if (!dragged && Math.abs(distance) < DRAG_START) return;
  dragged = true;
  strip.classList.add('is-dragging');
  strip.scrollLeft = press.scroll - distance;
});

addEventListener('pointerup', () => {
  press = undefined;
  strip?.classList.remove('is-dragging');
});

strip?.addEventListener('click', event => {
  const print = (event.target as Element).closest<HTMLElement>('[data-photo]');
  if (!print || dragged || !lightbox) return;
  const { photo = '', caption = '', camera = '' } = print.dataset;
  const image = lightbox.querySelector('img')!;
  image.src = photo;
  image.alt = caption;
  lightbox.querySelector('#lightbox-caption')!.textContent = caption;
  lightbox.querySelector('small')!.textContent = camera;
  lightbox.showModal();
});

// Clicking anywhere in the lightbox, or pressing Escape, closes it.
lightbox?.addEventListener('click', () => lightbox.close());
export {};
