const button = document.querySelector<HTMLButtonElement>('#theme-toggle');
const preference = matchMedia('(prefers-color-scheme: dark)');
function syncThemeButton() {
  const dark = document.documentElement.classList.contains('dark');
  button?.setAttribute('aria-pressed', String(dark));
  button?.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#18191c' : '#fdfbf7');
}
button?.addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  try { localStorage.setItem('deira-revamp-theme', dark ? 'dark' : 'light'); } catch { /* Theme works even when storage is unavailable. */ }
  syncThemeButton();
});
preference.addEventListener('change', event => {
  try { if (localStorage.getItem('deira-revamp-theme')) return; } catch { /* Use the system preference. */ }
  document.documentElement.classList.toggle('dark', event.matches);
  syncThemeButton();
});
syncThemeButton();
export {};
