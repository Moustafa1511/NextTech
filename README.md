# NexTech Academy: static website

Static, no build step, no dependencies. Plain HTML, CSS and JavaScript, built from the *Brand & Design System V4.0* and the launch brief in `Brand-Design.md`.

## Run locally
```bash
cd NexTech
npx serve .                      # or: python3 -m http.server 8080
# open the URL it prints (e.g. http://localhost:3000)
```
Open it through a server (not `file://`) so the Social Studio can export PNGs.

## Pages
| Page | Audience | Purpose |
|---|---|---|
| `index.html` | Public | Hero (official artwork), promise, programs, parent strip |
| `programs.html` | Public | Four-week course plan for ages 12–15 and future program concepts |
| `community.html` | Public | Agyal community, including NexTech Juniors and NexTech Teens |
| `parents.html` | Public | Safeguarding, practical course outcomes, FAQ |
| `join.html` | Public | 1,200 EGP fee, application form for ages 12–15 and school enquiries, and contact channels |
| `enroll.html` | Redirect | Legacy application link that opens the form on Join Us |
| `brand.html` | Team | Logos (SVG + PNG), colour tokens, type, visual rules, cover kit, asset specs |
| `studio.html` | Team | Post/cover/thumbnail maker at exact platform sizes (PNG), caption blueprint |
| `business.html` | Team | Business model: decisions, model canvas, funnel, timeline check, channels, cohort calculator, competitors, pillars, asset audit |
| `launch.html` | Team | Launch-gate checklist, roadmap, three launch phases, KPIs, risks |

English ⇄ Arabic (RTL) toggle in the header, or add `?lang=ar` to a URL. Translations live in `js/i18n.js`. Public Arabic copy is written in Egyptian Arabic and never uses "مراهقين" (brief rule).

## Before going live: edit `js/config.js`
1. `contactEmail`: put the real mailbox.
2. `formEndpoint`: a Formspree / Getform / similar URL so the waitlist submits in-page. Empty = opens the visitor's email app.
3. `phone` / `whatsapp` / `social`: review the public contact details. Use an Egyptian mobile number or an international number with `+` for `phone`, digits with country code for `whatsapp`, and HTTPS URLs for `social.facebook` and `social.instagram`. Empty channels display “Coming soon” on Join Us.
4. `preLaunch`: **keep `true` until the name is legally cleared** (brand manual p.24). It shows a preview banner and adds `noindex`. Set `false` at launch. Team pages are always `noindex`.

## Deploy
Any static host: GitHub Pages, Netlify, Cloudflare Pages, Vercel. Upload the folder as is. Team pages are *hidden, not secured*; put them behind host-level access control before deploying publicly, because `business.html` contains internal strategy.

## Brand assets
- `assets/img/hero-primary.jpg`: official hero from the PDF, "PRIMARY BRAND — HERO" label and baked-in white corners removed.
- `assets/brand/`: logo lockups as SVG (brand font embedded) and PNG. Working files; replace with the final masters after name clearance.
- `assets/social/`: master covers (YouTube 2560×1440 with art inside the 1546×423 safe area, Facebook 1640×624, website 1920×640). File names follow `NexTech_platform_asset_topic_YYYYMMDD_v01.ext`.
- `assets/fonts/`: Plus Jakarta Sans and Cairo, self-hosted (no Google Fonts request; better privacy and offline use).
- The tagline is deliberately never translated or altered.

## Data honesty
The business page separates confirmed facts (with sources) from recommendations and assumptions. The cohort calculator starts blank; no price, conversion rate or market figure is presented as verified. Competitor notes and school dates were checked on public pages on 17 Nov 2026 and must be re-verified before use.

## Still needed (not in this build)
Privacy Policy and Parental Consent pages (legal review), confirmed course schedule and venue, analytics (child-safe consent approach), final logo masters.
