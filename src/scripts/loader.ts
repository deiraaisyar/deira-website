const SCENE = 2600; // The labels are all on by then.
const IMAGE_WAIT = 1200; // Start anyway if the photos are slow.
const EXIT = 750;

const root = document.documentElement;
const loader = document.querySelector<HTMLElement>('#loader');
const pause = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

function run(loader: HTMLElement) {
  const timers: number[] = [];
  let done = false;

  function finish() {
    if (done) return;
    done = true;
    timers.forEach(clearTimeout);
    flyHome();
    loader.classList.add('is-leaving');
    root.classList.remove('is-loading'); // The hero starts writing underneath.
    loader.style.display = 'flex';
    setTimeout(() => loader.remove(), EXIT);
  }

  // Move the centre print onto the hero polaroid.
  function flyHome() {
    const print = loader.querySelector<HTMLElement>('.me');
    const target = document.querySelector<HTMLElement>('#hero .polaroid');
    if (!print || !target) return;
    const from = print.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    if (!from.width) return;
    print.style.translate = `${to.x + to.width / 2 - (from.x + from.width / 2)}px ${to.y + to.height / 2 - (from.y + from.height / 2)}px`;
    print.style.scale = String(to.width / from.width);
    print.style.rotate = '2deg';
  }

  function start() {
    if (done) return;
    loader.classList.add('is-playing');
    const epoch = loader.querySelector<HTMLElement>('[data-epoch]');
    ['epoch 2/3', 'epoch 3/3', 'got it!'].forEach((text, i) => {
      timers.push(window.setTimeout(() => { if (epoch) epoch.textContent = text; }, 750 * (i + 1)));
    });
    timers.push(window.setTimeout(finish, SCENE));
  }

  const images = [...loader.querySelectorAll('img')].map(image => image.decode().catch(() => {}));
  Promise.race([Promise.all(images), pause(IMAGE_WAIT)]).then(start);

  // Any tap, key, scroll or swipe skips.
  loader.addEventListener('click', finish);
  for (const type of ['keydown', 'wheel', 'touchmove']) addEventListener(type, finish, { once: true, passive: true });
}

if (loader && root.classList.contains('is-loading')) {
  try { sessionStorage.setItem('deira-intro-seen', '1'); } catch { /* It just plays again next time. */ }
  run(loader);
} else {
  loader?.remove();
}
