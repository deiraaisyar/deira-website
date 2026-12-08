// Mouse drag-to-scroll for any horizontal strip marked `data-drag-scroll`. Touch screens do this natively.
const DRAG_START = 6; // Pixels before a press counts as a drag rather than a click.

document.querySelectorAll<HTMLElement>('[data-drag-scroll]').forEach(strip => {
  let press: { x: number; scroll: number } | undefined;
  let dragged = false;

  strip.addEventListener('pointerdown', event => {
    dragged = false;
    if (event.pointerType === 'mouse' && event.button === 0) press = { x: event.clientX, scroll: strip.scrollLeft };
  });

  addEventListener('pointermove', event => {
    if (!press) return;
    const distance = event.clientX - press.x;
    if (!dragged && Math.abs(distance) < DRAG_START) return;
    dragged = true;
    strip.classList.add('is-dragging');
    strip.scrollLeft = press.scroll - distance;
  });

  addEventListener('pointerup', () => {
    press = undefined;
    strip.classList.remove('is-dragging');
  });

  // Letting go after a drag must not count as a click on what is underneath.
  strip.addEventListener('click', event => {
    if (dragged) event.stopPropagation();
  }, true);
});
export {};
