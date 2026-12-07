import { isMuted, playPencil, playTick, setMuted } from './sound';

const heading = document.querySelector<HTMLElement>('[data-handwriting]');
const replay = document.querySelector<HTMLButtonElement>('#replay-writing');
const mute = document.querySelector<HTMLButtonElement>('#mute-sound');
const WRITING_SECONDS = 1.2; // Matches the `write` animation in Hero.astro.

function write() {
  if (!heading) return;
  heading.style.animation = 'none';
  void heading.offsetWidth; // Restart the CSS animation.
  heading.style.animation = '';
  playPencil(WRITING_SECONDS);
}

function syncMute() {
  mute?.setAttribute('aria-pressed', String(isMuted()));
  mute?.setAttribute('aria-label', isMuted() ? 'Unmute sounds' : 'Mute sounds');
}

replay?.addEventListener('click', write);
mute?.addEventListener('click', () => {
  setMuted(!isMuted());
  syncMute();
  playTick();
});
syncMute();

// Browsers block audio until the visitor interacts, so the first tap replays the writing with sound.
addEventListener('pointerdown', event => {
  const onControl = (event.target as Element).closest('a, button, summary, input, textarea');
  if (!onControl && scrollY < 200) write();
}, { once: true });

// A soft tick on every other control.
document.addEventListener('click', event => {
  if ((event.target as Element).closest('a, button:not(#replay-writing, #mute-sound, #say-name, [data-page-turn]), summary')) playTick();
});
