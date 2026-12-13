// Builds the portfolio deck with the website's own design: `npm run ppt`.
// The slides are rendered from ppt/slides.astro in Chrome, then placed in PowerPoint as pictures,
// with the demo videos and links laid on top. Edit the text in src/data/ and run this again.
import PptxGenJS from 'pptxgenjs';
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { createReadStream, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';

const OUT = 'portfolio/Deira-Aisya-Refani-Portfolio';
const WIDTH = 13.333, PX = 1280; // Slide width in inches and in CSS pixels.
const work = mkdtempSync(join(tmpdir(), 'deira-ppt-'));
const site = resolve('portfolio/.site'); // Astro needs its output on the same disk as the project.

execFileSync('npx', ['astro', 'build', '--outDir', site], { env: { ...process.env, PPT: '1' }, stdio: 'ignore' });

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
const server = createServer((request, response) => {
  let file = join(site, decodeURIComponent(new URL(request.url, 'http://x').pathname));
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
  if (!file.startsWith(site) || !existsSync(file)) return response.writeHead(404).end();
  response.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(response);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));

/** Kenal-E has no recording, so its real screenshots are joined into a short one. */
function kenalVideo() {
  const out = join(work, 'kenal.mp4');
  const frames = [['home', 2.5], ['photo', 2], ['scan', 2], ['result', 4]];
  const inputs = frames.flatMap(([name, seconds]) => ['-loop', '1', '-t', String(seconds), '-i', `public/assets/demo/kenal-${name}.jpg`]);
  const graph = frames.map((_, i) => `[${i}:v]scale=960:540:force_original_aspect_ratio=decrease,pad=960:540:(ow-iw)/2:(oh-ih)/2:color=0xfafaf8,setsar=1,fps=24[v${i}]`).join(';')
    + ';' + frames.map((_, i) => `[v${i}]`).join('') + `concat=n=${frames.length}:v=1[v]`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...inputs, '-filter_complex', graph, '-map', '[v]', '-pix_fmt', 'yuv420p', out]);
  return out;
}
/** A still from a video, as the data URI PowerPoint shows before playing. */
function poster(video, at) {
  const png = join(work, 'poster.png');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(at), '-i', video, '-frames:v', '1', png]);
  return 'image/png;base64,' + readFileSync(png).toString('base64');
}

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: PX, height: 720 }, deviceScaleFactor: 2, colorScheme: 'light', reducedMotion: 'reduce' });
await page.goto(`http://127.0.0.1:${server.address().port}/slides/`, { waitUntil: 'networkidle' });
await page.evaluate(async () => {
  document.querySelectorAll('img').forEach((image) => { image.loading = 'eager'; });
  await Promise.all([...document.images].map((image) => image.decode().catch(() => {})));
  await document.fonts.ready;
  // Put each card's content below its heading and shrink it if it does not fit there.
  for (const card of document.querySelectorAll('.slide .card:not(.paper-card)')) {
    const content = [...card.children].filter((child) => !child.classList.contains('section-heading'));
    const room = Object.assign(document.createElement('div'), { className: 'room' });
    const body = Object.assign(document.createElement('div'), { className: 'body' });
    body.append(...content);
    room.append(body);
    card.append(room);
    if (body.offsetHeight > room.clientHeight) body.style.transform = `scale(${room.clientHeight / body.offsetHeight})`;
  }
});

const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE';
pptx.author = 'Deira Aisya Refani';
pptx.title = "Deira's Portfolio";
const blank = 'image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAAC0lEQVR4nGNgAAIAAAUAAXpeqz8AAAAASUVORK5CYII=';

// Make every slide part of the viewport, so none is photographed in pieces.
await page.setViewportSize({ width: PX, height: await page.evaluate(() => document.documentElement.scrollHeight) });
const slides = await page.$$('.slide');
for (const [index, element] of slides.entries()) {
  const origin = await element.boundingBox();
  const inches = (box) => ({ x: ((box.x - origin.x) / PX) * WIDTH, y: ((box.y - origin.y) / PX) * WIDTH, w: (box.width / PX) * WIDTH, h: (box.height / PX) * WIDTH });
  const picture = join(work, `slide-${index}.jpg`);
  await element.screenshot({ path: picture, type: 'jpeg', quality: 88 });
  const slide = pptx.addSlide();
  slide.addImage({ path: picture, x: 0, y: 0, w: WIDTH, h: 7.5 });

  const screen = await element.$('[data-video]');
  if (screen) {
    const source = await screen.getAttribute('data-video');
    const video = source === 'kenal' ? kenalVideo() : join('public', source);
    const at = source === 'kenal' ? 7.5 : source.includes('bisacare') ? 14 : 9;
    slide.addMedia({ type: 'video', path: video, cover: poster(video, at), ...inches(await screen.boundingBox()) });
  }
  for (const link of await element.$$('a[href]')) {
    const box = await link.boundingBox();
    // Site files such as the resume are opened from the live website.
    const url = (await link.getAttribute('href')).replace(/^\/(?!\/)/, 'https://deiraaisyar.vercel.app/');
    if (box && /^(https?|mailto):/.test(url)) slide.addImage({ data: blank, ...inches(box), hyperlink: { url } });
  }
}
await browser.close();
server.close();

mkdirSync('portfolio', { recursive: true });
await pptx.writeFile({ fileName: `${OUT}.pptx` });
for (const dir of [work, site]) rmSync(dir, { recursive: true, force: true });
console.log(`Saved ${OUT}.pptx (${slides.length} slides)`);
