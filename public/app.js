async function postJson(url, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

document.addEventListener('DOMContentLoaded', () => {
  const reqForm = document.getElementById('request-form');
  if (reqForm) {
    reqForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const username = document.getElementById('username').value.trim();
      const contact = document.getElementById('contact') ? document.getElementById('contact').value.trim() : '';
      const msg = document.getElementById('msg');
      msg.textContent = 'Requesting...';
      const r = await postJson('/api/request-otp', { username, contact, method: 'email' });
      if (r.ok) msg.textContent = 'OTP requested — check console or email (if configured).';
      else msg.textContent = r.data && r.data.error ? r.data.error : `Error: ${r.status}`;
    });
  }

  const verifyForm = document.getElementById('verify-form');
  if (verifyForm) {
    verifyForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const username = document.getElementById('username').value.trim();
      const otp = document.getElementById('otp').value.trim();
      const msg = document.getElementById('msg');
      msg.textContent = 'Verifying...';
      const r = await postJson('/api/verify-otp', { username, otp });
      if (r.ok) msg.textContent = 'Verified — login successful (demo).';
      else msg.textContent = r.data && r.data.error ? r.data.error : `Error: ${r.status}`;
    });
  }
});
