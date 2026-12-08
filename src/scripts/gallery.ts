// The click-to-enlarge lightbox for the photo strip.
const strip = document.querySelector<HTMLElement>('[data-gallery]');
const lightbox = document.querySelector<HTMLDialogElement>('#lightbox');

strip?.addEventListener('click', event => {
  const print = (event.target as Element).closest<HTMLElement>('[data-photo]');
  if (!print || !lightbox) return;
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
