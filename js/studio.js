/* Social Studio: draws brand-locked posts on a canvas and exports PNG. */
(function () {
  const $ = (id) => document.getElementById(id);
  const cv = $('cv'), ctx = cv.getContext('2d');
  const C = { teal: '#063F42', lime: '#B9F66B', mid: '#101A23', off: '#F6F8F5', violet: '#7453E8', yellow: '#FFD85A', blue: '#2F7DF0' };
  const THEMES = {
    idea:      { bg: C.teal,   accent: C.lime,   capsuleText: C.mid },
    explain:   { bg: C.violet, accent: C.yellow, capsuleText: C.mid },
    challenge: { bg: C.teal,   accent: C.blue,   capsuleText: '#fff' },
    build:     { bg: C.mid,    accent: C.lime,   capsuleText: C.mid }
  };
  const hero = new Image();
  hero.src = 'assets/img/hero-primary.jpg';
  // crop of the hero artwork containing learners + robot + cubes
  const CROP = { x: 1000, y: 0, w: 1172, h: 724 };

  function wrap(text, maxW) {
    const lines = [];
    text.split('\n').forEach((para) => {
      const words = para.split(/\s+/).filter(Boolean);
      let line = '';
      words.forEach((w) => {
        const test = line ? line + ' ' + w : w;
        if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
      });
      lines.push(line);
    });
    return lines;
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function drawCharacters(W, H, theme, landscape) {
    const th = THEMES[theme];
    const aspect = CROP.w / CROP.h;
    const targetHeight = landscape ? H * 0.94 : H * (H > W * 1.5 ? 0.46 : 0.5);
    const dh = Math.min(targetHeight, W / aspect);
    const dw = dh * aspect;
    const dx = W - dw * (landscape ? 0.94 : 1), dy = H - dh;
    const off = document.createElement('canvas'); off.width = Math.ceil(dw); off.height = Math.ceil(dh);
    const o = off.getContext('2d');
    o.drawImage(hero, CROP.x, CROP.y, CROP.w, CROP.h, 0, 0, dw, dh);
    // soft fade on left and top so the art melts into the flat background colour
    o.globalCompositeOperation = 'destination-in';
    let g = o.createLinearGradient(0, 0, dw, 0);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(landscape ? 0.34 : 0.28, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,1)');
    o.fillStyle = g; o.fillRect(0, 0, dw, dh);
    g = o.createLinearGradient(0, 0, 0, dh);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.2, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,1)');
    o.fillStyle = g; o.fillRect(0, 0, dw, dh);
    // tint a soft glow behind the art
    const glow = ctx.createRadialGradient(dx + dw * 0.65, dy + dh * 0.55, 10, dx + dw * 0.65, dy + dh * 0.55, dw * 0.6);
    glow.addColorStop(0, 'rgba(60,200,214,.35)'); glow.addColorStop(1, 'rgba(60,200,214,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
    ctx.drawImage(off, dx, dy);
  }

  function draw() {
    const [W, H] = $('fmt').value.split('x').map(Number);
    cv.width = W; cv.height = H;
    const theme = $('theme').value, th = THEMES[theme];
    const ar = $('lang').value === 'ar';
    const landscape = W > H;
    const u = W / 1080 * (landscape ? 0.9 : 1);       // scale unit
    const pad = Math.round(W * (landscape ? 0.06 : 0.07));

    // background: flat brand colour with a calm teal/cyan atmosphere
    ctx.fillStyle = th.bg; ctx.fillRect(0, 0, W, H);
    const atm = ctx.createLinearGradient(0, H, W, 0);
    atm.addColorStop(0, 'rgba(60,200,214,.28)'); atm.addColorStop(0.55, 'rgba(60,200,214,0)');
    ctx.fillStyle = atm; ctx.fillRect(0, 0, W, H);

    if ($('chars').checked && hero.complete && hero.naturalWidth) drawCharacters(W, H, theme, landscape);

    const textW = landscape ? W * 0.5 - pad : W - pad * 2 - (H > W * 1.5 ? 0 : W * 0.04);
    ctx.textBaseline = 'alphabetic';
    const fontEn = '"Plus Jakarta Sans","Segoe UI",Arial,sans-serif', fontAr = '"Cairo","Plus Jakarta Sans",sans-serif';
    const bodyFont = ar ? fontAr : fontEn;

    // Logo lockup (always LTR, English)
    ctx.direction = 'ltr'; ctx.textAlign = 'left';
    const lw = 92 * u;
    ctx.font = `800 ${lw}px ${fontEn}`;
    const nexW = ctx.measureText('Nex').width, techW = ctx.measureText('Tech').width;
    const lx = pad, ly = pad + lw * 0.8;
    ctx.fillStyle = '#fff'; ctx.fillText('Nex', lx, ly);
    ctx.fillStyle = C.lime; ctx.fillText('Tech', lx + nexW, ly);
    ctx.font = `700 ${lw * 0.26}px ${fontEn}`; ctx.fillStyle = '#fff';
    const sub = 'A C A D E M Y'; ctx.fillText(sub, lx + (nexW + techW - ctx.measureText(sub).width) / 2, ly + lw * 0.36);
    let y = ly + lw * 0.36 + 44 * u;

    // Tagline (optional)
    if ($('tagline').checked) {
      ctx.font = `700 ${34 * u}px ${fontEn}`; ctx.fillStyle = '#fff';
      const a = 'The Next Generation of ', b = 'Intelligence.';
      ctx.fillText(a, lx, y); ctx.fillStyle = C.lime; ctx.fillText(b, lx + ctx.measureText(a).width, y);
      y += 40 * u;
    }
    y += 30 * u;

    // Keyword capsule
    const tag = $('tag').value.trim();
    ctx.direction = ar ? 'rtl' : 'ltr';
    if (tag) {
      const tf = 700 * 1; ctx.font = `800 ${40 * u}px ${bodyFont}`;
      const tw = ctx.measureText(tag).width + 56 * u, th2 = 70 * u;
      const cx = ar && !landscape ? lx : lx; // capsule stays on the left with the logo
      roundRect(cx, y, tw, th2, th2 / 2); ctx.fillStyle = th.accent; ctx.fill();
      ctx.fillStyle = th.capsuleText; ctx.textAlign = 'center'; ctx.fillText(tag, cx + tw / 2, y + th2 * 0.68);
      y += th2 + 56 * u;
    }

    // Headline
    const hl = $('headline').value.trim();
    let size = (landscape ? 104 : 96) * u * 1.0;
    ctx.fillStyle = '#fff'; ctx.textAlign = ar ? 'right' : 'left';
    const tx = ar ? lx + textW : lx;
    let lines;
    for (; size > 40 * u; size -= 4) {
      ctx.font = `800 ${size}px ${bodyFont}`; lines = wrap(hl, textW);
      if (lines.length <= (landscape ? 4 : 3)) break;
    }
    const lh = size * (ar ? 1.35 : 1.08);
    lines.forEach((ln, i) => ctx.fillText(ln, tx, y + size + i * lh));
    y += size + (lines.length - 1) * lh + 28 * u;

    // accent rule + supporting line
    ctx.fillStyle = th.accent;
    roundRect(ar ? tx - 130 * u : tx, y, 130 * u, 10 * u, 5 * u); ctx.fill();
    y += 56 * u;
    const subT = $('sub').value.trim();
    if (subT) {
      ctx.font = `600 ${40 * u}px ${bodyFont}`; ctx.fillStyle = 'rgba(255,255,255,.92)';
      wrap(subT, textW).forEach((ln, i) => ctx.fillText(ln, tx, y + i * 52 * u));
    }

    // alt text for accessibility
    $('alt').value = `NexTech Academy ${$('fmt').selectedOptions[0].text.split('·')[0].trim()}: "${hl}"${subT ? ' — ' + subT : ''}.` +
      ($('chars').checked ? ' Two smiling students and a friendly white robot with glowing cubes.' : '');
    cv.setAttribute('aria-label', 'Post preview: ' + hl);
  }

  ['fmt', 'theme', 'lang', 'tag', 'headline', 'sub', 'chars', 'tagline'].forEach((id) => $(id).addEventListener('input', draw));
  $('lang').addEventListener('change', () => {
    // Arabic copy follows the brand writing rules: natural Egyptian Arabic; never use "مراهقين" in public copy.
    if ($('lang').value === 'ar') { $('tag').value = 'AI ببساطة'; $('headline').value = 'الذكاء الاصطناعي يعني إيه؟'; $('sub').value = 'ببساطة وسهولة للأطفال والشباب'; }
    else { $('tag').value = 'AI 101'; $('headline').value = 'What is AI?'; $('sub').value = 'Learn / Build / Create'; }
    draw();
  });

  const ready = () => draw();
  hero.addEventListener('load', ready);
  if (document.fonts && document.fonts.load) {
    Promise.all([document.fonts.load('800 40px "Plus Jakarta Sans"'), document.fonts.load('800 40px "Cairo"'), document.fonts.load('600 40px "Cairo"')]).then(ready, ready);
  }
  ready();

  $('dl').addEventListener('click', () => {
    const s = $('dlstatus');
    try {
      cv.toBlob((blob) => {
        if (!blob) { s.textContent = 'Export blocked. Open the site via a local server (see README).'; s.className = 'form-status err'; return; }
        const a = document.createElement('a'); const d = new Date().toISOString().slice(0, 10).replace(/-/g, '');
        const topic = ($('headline').value || 'post').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) || 'post';
        a.download = `NexTech_social_${$('theme').value}_${topic}_${d}_v01.png`;
        a.href = URL.createObjectURL(blob); a.click(); URL.revokeObjectURL(a.href);
        s.textContent = 'Saved. Remember: do not publish before the launch gate is cleared.'; s.className = 'form-status ok';
      }, 'image/png');
    } catch (e) { s.textContent = 'Export blocked. Open the site via a local server (see README).'; s.className = 'form-status err'; }
  });

  $('cpcap').addEventListener('click', async () => {
    const parts = ['c1', 'c2', 'c3', 'c4', 'c5'].map((i) => $(i).value.trim()).filter(Boolean);
    const s = $('capstatus');
    try { await navigator.clipboard.writeText(parts.join('\n\n')); s.textContent = 'Caption copied.'; s.className = 'form-status ok'; }
    catch { s.textContent = 'Could not copy automatically; select the text and copy manually.'; s.className = 'form-status err'; }
  });
})();
