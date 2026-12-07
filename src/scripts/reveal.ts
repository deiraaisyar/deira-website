// Elements marked `data-reveal` start hidden and animate in when scrolled to.
// The hidden state is only set from here, so everything stays visible without JavaScript.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      (target as HTMLElement).dataset.reveal = 'shown';
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px -15% 0px' });

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(element => {
    element.dataset.reveal = 'waiting';
    observer.observe(element);
  });
}
export {};
