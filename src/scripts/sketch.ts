import { playPencil } from './sound';

// Points are stored relative to the page's horizontal centre, so doodles stay put on resize.
type Point = { x: number; y: number };
// Controls, and the whole navigation bar so a near miss there never leaves a dot.
const SKIP = 'header nav, a, button, input, textarea, select, label, summary, dialog, [data-book], [data-drag-scroll], #loader';

const canvas = document.querySelector<HTMLCanvasElement>('#sketch-canvas');
const toggle = document.querySelector<HTMLButtonElement>('#sketch-toggle');
const clear = document.querySelector<HTMLButtonElement>('#sketch-clear');
const context = canvas?.getContext('2d');
const root = document.documentElement;

let strokes: Point[][] = [];
let current: Point[] | undefined;
let enabled = true;
let lastSound = 0;

function redraw() {
  if (!canvas || !context) return;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  context.strokeStyle = root.classList.contains('dark') ? '#8ab4ff' : '#1d5bd8';
  context.lineWidth = 2.5;
  context.lineCap = context.lineJoin = 'round';
  const centre = root.clientWidth / 2;
  for (const stroke of strokes) {
    context.beginPath();
    for (const { x, y } of stroke) context.lineTo(x + centre, y - scrollY);
    context.stroke();
  }
  context.setTransform(1, 0, 0, 1, 0, 0);
}

function resize() {
  if (!canvas) return;
  canvas.width = canvas.clientWidth * devicePixelRatio;
  canvas.height = canvas.clientHeight * devicePixelRatio;
  redraw();
}

const toPoint = (event: PointerEvent): Point => ({ x: event.clientX - root.clientWidth / 2, y: event.clientY + scrollY });

function setEnabled(value: boolean) {
  enabled = value;
  root.classList.toggle('sketching', value);
  toggle?.setAttribute('aria-pressed', String(value));
  if (toggle) toggle.textContent = `✎ doodle: ${value ? 'on' : 'off'}`;
}

addEventListener('pointerdown', event => {
  const onScrollbar = event.clientX >= root.clientWidth;
  if (!enabled || event.button !== 0 || event.pointerType === 'touch' || onScrollbar) return;
  if ((event.target as Element).closest(SKIP)) return;
  event.preventDefault(); // Stops text from being selected while drawing.
  current = [toPoint(event), toPoint(event)];
  strokes.push(current);
  if (clear) clear.hidden = false;
  redraw();
});

addEventListener('pointermove', event => {
  if (!current) return;
  current.push(toPoint(event));
  if (event.timeStamp - lastSound > 120) {
    playPencil(.1);
    lastSound = event.timeStamp;
  }
  redraw();
});

for (const type of ['pointerup', 'pointercancel', 'blur']) addEventListener(type, () => { current = undefined; });

toggle?.addEventListener('click', () => setEnabled(!enabled));
clear?.addEventListener('click', () => {
  strokes = [];
  clear.hidden = true;
  redraw();
});

addEventListener('scroll', redraw, { passive: true });
addEventListener('resize', resize);
new MutationObserver(redraw).observe(root, { attributeFilter: ['class'] });
setEnabled(true);
resize();
