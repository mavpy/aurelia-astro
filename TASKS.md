# TASKS.md

Status: `[ ]` todo · `[~]` in progress · `[x]` done

## Step 1: Scaffold ✅
- [x] Astro minimal project in the repo root
- [x] AGENTS.md and TASKS.md
- [x] `npm run build` passes

## Step 2: Port the Webflow design (waiting for user approval)
- [ ] Copy css/js/images/fonts/videos/documents into `public/`
- [ ] `src/layouts/Base.astro`: head/meta, CSS, Webflow `data-wf-*` attrs, scripts (jQuery, webflow.js, GSAP, Lenis)
- [ ] Extract nav and footer into components
- [ ] Port the home page (`index.html`) and check it against the original
- [ ] Port the remaining pages: about, services, dentist, blog, faq, contact-us, 404, utility pages
- [ ] CMS detail pages (services, dentist, post) to content collections + dynamic routes
- [ ] Fix internal links (`about.html` to `/about`)

## Step 3: Ukrainian language
- [ ] Astro i18n config (en default, uk)
- [ ] Translation strings and a language switcher

## Step 4: Booking (optional)
- [ ] Calendly embed on the contact/booking page

## Later / ideas
- [ ] Optimize assets (Astro `<Image>`, trim the unused `-p-*` responsive variants)
- [ ] Contact form backend (the Webflow forms will not work off Webflow)
- [ ] Deploy target
