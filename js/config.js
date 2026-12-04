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

  // Public academy social profiles. Leave unused channels empty.
  social: {
    instagram: 'https://www.instagram.com/nextech1254/',
    tiktok: '',
    youtube: '',
    facebook: 'https://www.facebook.com/profile.php?id=61596803693832'
  },
  phone: '0150 150 9899',      // public mobile number in Egyptian local or international format
  whatsapp: '201501509899'    // public WhatsApp number as digits only, including country code
};
