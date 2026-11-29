const form = document.querySelector<HTMLFormElement>('#contact-form');
const status = document.querySelector<HTMLElement>('#form-status');
form?.addEventListener('submit', async event => {
  event.preventDefault();
  const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!submit || !status || !form.reportValidity()) return;
  submit.disabled = true;
  submit.textContent = 'Sending…';
  status.textContent = '';
  try {
    const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('Message delivery failed');
    status.textContent = 'Message sent! I’ll get back to you soon.';
    form.reset();
  } catch {
    status.textContent = 'Your message could not be sent. Please try again or email deiraaisyarefani@gmail.com.';
  } finally {
    submit.disabled = false;
    submit.textContent = 'Send message';
  }
});
export {};
