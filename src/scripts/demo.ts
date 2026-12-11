// Touch screens can't hover, so demos there play while they are on screen.
if (matchMedia('(hover: none)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle('is-playing', entry.isIntersecting);
  }, { threshold: .8 });
  document.querySelectorAll('[data-autoplay]').forEach(demo => observer.observe(demo));
}
export {};

// Card recordings play while the card is hovered or focused; on touch screens, while in view.
document.querySelectorAll<HTMLVideoElement>('[data-hover-video]').forEach(video => {
  const card = video.closest('.project-card, [data-open-project]');
  video.addEventListener('playing', () => video.classList.add('is-playing'));

  function play() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    video.play().catch(() => { /* The screenshot simply stays. */ });
  }
  function stop() {
    video.pause();
    video.currentTime = 0;
    video.classList.remove('is-playing');
  }

  if (matchMedia('(hover: none)').matches) {
    new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : stop()), { threshold: .8 }).observe(video);
  } else {
    card?.addEventListener('pointerenter', play);
    card?.addEventListener('pointerleave', stop);
    card?.addEventListener('focusin', play);
    card?.addEventListener('focusout', stop);
  }
});
