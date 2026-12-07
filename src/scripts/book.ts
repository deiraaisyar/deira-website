import { playPageTurn } from './sound';

const TURNED_ANGLE = -115; // Matches .is-turned in Binder.astro.
const DRAG_START = 8; // Pixels before a press counts as a drag rather than a click.
const COMMIT = .25; // Fraction of the page width that completes a turn.

document.querySelectorAll<HTMLElement>('[data-book]').forEach(book => {
  const spread = book.querySelector<HTMLElement>('.spread');
  const pages = [...book.querySelectorAll<HTMLElement>('[data-page]')];
  const previous = book.querySelector<HTMLButtonElement>('[data-page-turn="-1"]');
  const next = book.querySelector<HTMLButtonElement>('[data-page-turn="1"]');
  if (!spread || pages.length < 2) return;

  let current = 0;
  let press: { x: number; y: number; id: number } | undefined;
  let drag: { page: HTMLElement; step: number; progress: number } | undefined;
  let justDragged = false;

  function show(target: number) {
    current = Math.max(0, Math.min(target, pages.length - 1));
    pages.forEach((page, i) => {
      page.classList.toggle('is-turned', i < current);
      page.inert = i !== current; // Only the open page can be clicked or read.
    });
    if (previous) previous.hidden = current === 0;
    if (next) next.hidden = current === pages.length - 1;
  }

  function turn(step: number) {
    if (!pages[current + step]) return;
    playPageTurn();
    show(current + step);
  }

  function endDrag(commit: boolean) {
    press = undefined;
    if (!drag) return;
    const { page, step, progress } = drag;
    drag = undefined;
    spread!.classList.remove('is-dragging');
    page.style.transition = '';
    void page.offsetWidth; // Animate onwards from where the finger let go.
    page.style.transform = page.style.visibility = '';
    if (commit && progress > COMMIT) turn(step);
  }

  spread.addEventListener('pointerdown', event => {
    justDragged = false;
    if (event.button === 0) press = { x: event.clientX, y: event.clientY, id: event.pointerId };
  });

  spread.addEventListener('pointermove', event => {
    if (!press) return;
    const dx = event.clientX - press.x;
    if (!drag) {
      if (Math.abs(dx) < DRAG_START || Math.abs(dx) < Math.abs(event.clientY - press.y)) return;
      // Pulling left lifts the open page; pulling right brings the previous one back.
      const step = dx < 0 ? 1 : -1;
      if (!pages[current + step]) return;
      drag = { page: pages[step === 1 ? current : current - 1], step, progress: 0 };
      justDragged = true;
      spread.setPointerCapture(press.id);
      spread.classList.add('is-dragging');
      drag.page.style.transition = 'none';
      drag.page.style.visibility = 'visible';
    }
    drag.progress = Math.max(0, Math.min((-dx * drag.step) / (spread.clientWidth * .7), 1));
    const turned = drag.step === 1 ? drag.progress : 1 - drag.progress;
    drag.page.style.transform = `rotateY(${TURNED_ANGLE * turned}deg)`;
  });

  spread.addEventListener('pointerup', () => endDrag(true));
  spread.addEventListener('pointercancel', () => endDrag(false));

  // A plain click turns too: right half forwards, left half back. Rows still unfold.
  spread.addEventListener('click', event => {
    if (justDragged) {
      event.preventDefault();
      event.stopPropagation();
      justDragged = false;
      return;
    }
    const target = event.target as Element;
    const corner = target.closest<HTMLElement>('[data-page-turn]');
    if (corner) return turn(Number(corner.dataset.pageTurn));
    if (target.closest('details')) return;
    const { left, width } = spread.getBoundingClientRect();
    turn(event.clientX > left + width / 2 ? 1 : -1);
  }, true);

  book.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') turn(1);
    if (event.key === 'ArrowLeft') turn(-1);
  });
});
