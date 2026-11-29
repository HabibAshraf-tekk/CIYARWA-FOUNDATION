/* Enquiry form. Works as a demo until FORM_ENDPOINT is set (see README.md). */
const FORM_ENDPOINT = ''; // e.g. 'https://api.web3forms.com/submit'
const ACCESS_KEY = '';    // Web3Forms access key (leave empty for other services)

const form = document.getElementById('f');
const note = document.getElementById('note');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = new FormData(form);
  if (data.get('botcheck')) return; // honeypot: bots tick the hidden box
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  try {
    if (FORM_ENDPOINT) {
      if (ACCESS_KEY) data.append('access_key', ACCESS_KEY);
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: data });
      if (!res.ok) throw new Error('Request failed');
    }
    note.textContent = 'Thank you. Your enquiry has been noted and we will be in touch.';
    form.reset();
  } catch {
    note.textContent = 'Sorry, something went wrong. Please try again.';
  } finally {
    btn.disabled = false;
  }
});
