const output = document.querySelector<HTMLElement>('#local-time');
const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Jakarta' });

function tick() {
  if (output) output.textContent = format.format(new Date());
}

tick();
setInterval(tick, 15_000);
export {};
