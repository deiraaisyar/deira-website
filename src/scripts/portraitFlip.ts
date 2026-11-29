document.querySelectorAll<HTMLButtonElement>('[data-portrait-flip]').forEach(button => {
  const front = button.querySelector<HTMLElement>('[data-portrait-front]');
  const back = button.querySelector<HTMLElement>('[data-portrait-back]');
  const photoReady = button.dataset.photoReady === 'true';

  button.addEventListener('click', () => {
    const flipped = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(flipped));
    button.setAttribute('aria-label', flipped
      ? 'Flip back to my illustrated avatar'
      : photoReady ? 'Flip to my real photo' : 'Flip to the photo placeholder');
    front?.setAttribute('aria-hidden', String(flipped));
    back?.setAttribute('aria-hidden', String(!flipped));
  });
});

export {};
