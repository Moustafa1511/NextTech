/* Single place to edit business settings. No build step needed. */
window.NEXTECH = {
  // LAUNCH GATE (brand manual p.24): keep true until trademark/domain/legal clearance is complete.
  // While true: a "preview" banner shows on every page and pages carry noindex.
  preLaunch: true,

  // Where waitlist/enquiry forms go. Options:
  //  1) Set formEndpoint to a Formspree / Getform / Netlify-compatible URL (POST, JSON) -> submits in-page.
  //  2) Leave it empty -> the form opens the visitor's email app addressed to contactEmail.
  formEndpoint: '',
  contactEmail: 'hello@example.com',   // TODO: replace with the real academy mailbox once the domain is confirmed

  // Example only (availability NOT verified). Replace once handles are confirmed.
  social: {
    instagram: '',   // e.g. 'https://instagram.com/nextech.academy'
    tiktok: '',
    youtube: '',
    facebook: ''
  },
  whatsapp: ''       // e.g. '201000000000' (digits only, with country code) – shows a WhatsApp button when set
};
