/* Injects the shared header, footer and pre-launch notice. English is the source text; Arabic lives in i18n.js */
(function () {
  const cfg = window.NEXTECH || {};
  const page = document.body.dataset.page || '';
  const logo = (cls = '') =>
    `<span class="logo ${cls}" aria-label="NexTech Academy"><span class="logo-word">Nex<b>Tech</b></span><span class="logo-sub">ACADEMY</span></span>`;

  const nav = [
    ['index.html', 'home', 'nav.home', 'Home'],
    ['programs.html', 'programs', 'nav.programs', 'Programs'],
    ['community.html', 'community', 'nav.community', 'Community'],
    ['parents.html', 'parents', 'nav.parents', 'For Parents'],
    ['join.html', 'join', 'nav.join', 'Join Us']
  ];
  const team = [
    ['brand.html', 'brand', 'nav.brand', 'Brand Kit'],
    ['studio.html', 'studio', 'nav.studio', 'Social Studio'],
    ['business.html', 'business', 'nav.business', 'Business Model'],
    ['launch.html', 'launch', 'nav.launch', 'Launch Plan']
  ];

  const header = `
  <a class="skip" href="#main" data-i18n="a11y.skip">Skip to content</a>
  ${cfg.preLaunch ? `<div class="notice print-hide" role="note" data-i18n="notice.pre">Preview site: the NexTech name is provisional and pending legal clearance. Not yet open to the public.</div>` : ''}
  <header class="site-header print-hide">
    <div class="container header-in">
      <a href="index.html" class="on-dark" aria-label="NexTech Academy home" style="text-decoration:none">${logo('on-dark')}</a>
      <nav class="nav" id="nav" aria-label="Main">
        ${nav.map(n => `<a href="${n[0]}" data-i18n="${n[2]}" ${page === n[1] ? 'aria-current="page"' : ''}>${n[3]}</a>`).join('')}
      </nav>
      <div class="header-actions">
        <button class="lang-btn" id="lang-toggle" type="button" aria-label="Switch language / تغيير اللغة">عربي</button>
        <button class="menu-btn" id="menu-btn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div>
  </header>`;

  const social = Object.entries(cfg.social || {}).filter(([, v]) => v)
    .map(([k, v]) => `<li><a href="${v}" rel="noopener" target="_blank">${k[0].toUpperCase() + k.slice(1)}</a></li>`).join('');

  const footer = `
  <footer class="site-footer print-hide">
    <div class="container">
      <div class="footer-grid">
        <div>
          <span class="on-dark">${logo('on-dark')}</span>
          <p style="margin-top:14px" data-i18n="brand.tagline">The Next Generation of Intelligence.</p>
          <p data-i18n="footer.about">Our first AI and coding course is for beginners ages 12–15.</p>
        </div>
        <div>
          <h4 data-i18n="footer.explore">Explore</h4>
          <ul>${nav.map(n => `<li><a href="${n[0]}" data-i18n="${n[2]}">${n[3]}</a></li>`).join('')}</ul>
        </div>
        <div>
          <h4 data-i18n="footer.team">Team tools</h4>
          <ul>${team.map(n => `<li><a href="${n[0]}" data-i18n="${n[2]}">${n[3]}</a></li>`).join('')}</ul>
        </div>
        <div>
          <h4 data-i18n="footer.contact">Contact</h4>
          <ul>
            <li><a href="mailto:${cfg.contactEmail || ''}">${cfg.contactEmail || ''}</a></li>
            ${cfg.whatsapp ? `<li><a href="https://wa.me/${cfg.whatsapp}" rel="noopener" target="_blank">WhatsApp</a></li>` : ''}
            ${social}
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© <span id="yr"></span> NexTech Academy · <span data-i18n="footer.prov">Provisional brand, pending trademark clearance.</span></span>
        <span data-i18n="footer.safe">AI supports learning, it never replaces thinking.</span>
      </div>
    </div>
  </footer>`;

  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);
  document.getElementById('yr').textContent = new Date().getFullYear();

  const btn = document.getElementById('menu-btn'), navEl = document.getElementById('nav');
  btn.addEventListener('click', () => {
    const open = navEl.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });

  // Label table cells with their column header so wide tables can stack into cards on phones.
  document.querySelectorAll('.table-wrap table').forEach((t) => {
    const heads = [...t.querySelectorAll('thead th')].map((th) => th.textContent.trim());
    if (heads.length < 3) return; // short tables read fine as-is
    t.classList.add('stack');
    t.querySelectorAll('tbody tr').forEach((tr) => [...tr.children].forEach((td, i) => td.setAttribute('data-label', heads[i] || '')));
  });

  // Launch gate: keep unfinished sites out of search engines.
  if (cfg.preLaunch && !document.querySelector('meta[name=robots]')) {
    const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex, nofollow';
    document.head.appendChild(m);
  }
})();
