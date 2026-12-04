/* Show a contact link only after its public destination has been configured. */
(function () {
  const { phone = '', whatsapp = '', social = {} } = window.NEXTECH || {};
  const phoneDigits = phone.replace(/[().\s-]/g, '');
  const phoneDial = /^01[0125]\d{8}$/.test(phoneDigits) ? `+20${phoneDigits.slice(1)}` : phoneDigits;

  const destinations = {
    phone: /^\+[1-9]\d{6,14}$/.test(phoneDial) ? `tel:${phoneDial}` : '',
    whatsapp: /^[1-9]\d{6,14}$/.test(whatsapp) ? `https://wa.me/${whatsapp}` : '',
    facebook: social.facebook,
    instagram: social.instagram
  };

  document.querySelectorAll('[data-contact]').forEach((link) => {
    const channel = link.dataset.contact;
    const href = destinations[channel];
    const isPhone = channel === 'phone';
    if (!href || (!isPhone && !href.startsWith('https://'))) return;

    link.href = href;
    if (isPhone) link.textContent = phone;
    link.hidden = false;
    link.nextElementSibling.hidden = true;
  });
})();
