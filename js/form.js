/* Waitlist form: POSTs JSON to NEXTECH.formEndpoint if set; otherwise falls back to a prefilled email (mailto). */
(function () {
  const cfg = window.NEXTECH || {};
  const form = document.getElementById('waitlist');
  if (!form) return;
  const status = document.getElementById('status');
  const t = (k, d) => (window.nxT ? window.nxT(k, d) : d);

  const qp = new URLSearchParams(location.search).get('program');
  if (qp && form.program.querySelector(`option[value="${qp}"]`)) form.program.value = qp;

  const say = (msg, ok) => { status.textContent = msg; status.className = 'form-status ' + (ok ? 'ok' : 'err'); };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.website.value) return; // honeypot: bots fill this
    const name = form.name.value.trim(), email = form.email.value.trim();
    if (!name) { say(t('enr.err.name', 'Please enter your name.')); form.name.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { say(t('enr.err.email', 'Please enter a valid email address.')); form.email.focus(); return; }
    if (!form.consent.checked) { say(t('enr.err.consent', 'Please confirm the consent box so we can contact you.')); form.consent.focus(); return; }

    const data = {
      role: form.role.value, name, email, phone: form.phone.value.trim(),
      program: form.program.value, age_group: form.age_group.value, message: form.message.value.trim(),
      lang: document.documentElement.lang, submitted_at: new Date().toISOString()
    };

    if (cfg.formEndpoint) {
      try {
        const r = await fetch(cfg.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error(r.status);
        form.reset();
        say(t('enr.ok', 'Thank you! You are on the list. We will be in touch soon.'), true);
      } catch (err) {
        say(t('enr.err.send', 'Sorry, something went wrong. Please try again or email us directly.'));
      }
      return;
    }

    // No backend configured: open the visitor's email app with the details prefilled.
    const body = Object.entries(data).filter(([k]) => k !== 'submitted_at').map(([k, v]) => `${k}: ${v}`).join('\n');
    location.href = `mailto:${cfg.contactEmail}?subject=${encodeURIComponent('NexTech Academy waitlist')}&body=${encodeURIComponent(body)}`;
    say(t('enr.mailto', 'Your email app should open with your details ready to send. If it does not, email us directly.'), true);
  });
})();
