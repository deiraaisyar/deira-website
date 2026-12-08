const menu = document.querySelector<HTMLButtonElement>('#menu-toggle');
const links = document.querySelector<HTMLElement>('#navigation-links');
function closeMenu() {
  menu?.setAttribute('aria-expanded', 'false');
  menu?.setAttribute('aria-label', 'Open navigation');
  links?.classList.remove('is-open');
}
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  links?.classList.toggle('is-open', open);
});
links?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
// Tapping anywhere outside the bar closes the menu.
document.addEventListener('pointerdown', event => { if (!(event.target as Element).closest('header nav')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
matchMedia('(min-width: 768px)').addEventListener('change', closeMenu);
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    document.querySelectorAll('[data-nav]').forEach(link => {
      if ((link as HTMLElement).dataset.nav === entry.target.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
}, { rootMargin: '-15% 0px -50% 0px', threshold: 0 });
document.querySelectorAll('section[id]').forEach(section => observer.observe(section));
const header = document.querySelector('header');
const syncHeader = () => header?.classList.toggle('is-scrolled', scrollY > 24);
addEventListener('scroll', syncHeader, { passive: true });
syncHeader();
export {};
