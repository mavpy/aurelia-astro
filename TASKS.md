# TASKS.md

Status: `[ ]` todo · `[~]` in progress · `[x]` done

## Step 1: Scaffold ✅
- [x] Astro minimal project in the repo root
- [x] AGENTS.md and TASKS.md
- [x] `npm run build` passes

## Step 2: Port the Webflow design ✅
- [x] Copy css/js/images/fonts/videos/documents into `public/`
- [x] `src/layouts/Base.astro`: head/meta, CSS, Webflow `data-wf-*` attrs, scripts (jQuery, webflow.js, GSAP, Lenis)
- [x] `Nav.astro` (variant `base`/`transparent`, active link from the URL) and `Footer.astro`
- [x] Port all pages 1:1: home, about, services, dentist, blog, faq, contact-us, detail_* (static), 404, utility pages
- [x] Internal links rewritten (`about.html` to `/about`), assets use absolute `/images/...` paths
- [x] Checked: text, tags and classes match the originals on every page, no missing assets or broken links, page heights match in Chrome, no console errors
- Skipped: `401.html` (Webflow password page), `utility-pages/instructions.html` (template docs), `home-old`, `home---test`

## Step 2b: Cleanup (next)
- [ ] CMS detail pages (services, dentist, post) to content collections + dynamic routes (`/services/[slug]` and so on); the list pages link to `#` for now
- [ ] Replace template placeholders: "AirOral" leftovers, Varna/BG details in the terms page JSON-LD, the `Services image.webp` that still loads from the Webflow CDN on detail_services
- [ ] Set `site` in `astro.config.mjs` once the domain is known (absolute og:image URLs, canonical, sitemap)
- [ ] Self-host the CDN scripts (jQuery, GSAP, Lenis) so the site doesn't depend on Webflow's CDN

## Step 3: Ukrainian language
- [ ] Astro i18n config (en default, uk)
- [ ] Translation strings and a language switcher

## Step 4: Booking (optional)
- [ ] Calendly embed on the contact/booking page

## Later / ideas
- [ ] Optimize assets (Astro `<Image>`, trim the unused `-p-*` responsive variants)
- [ ] Contact + newsletter form backend (Webflow forms only submit on Webflow hosting)
- [ ] Deploy target
