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

## Step 2b: Cleanup ✅
- [x] Webflow CMS content imported from the live site into content collections (`src/content/`): 6 services, 9 dentists, 10 posts, plus 30 images in `public/images/cms/`
- [x] Dynamic routes `/services/[slug]`, `/dentist/[slug]`, `/post/[slug]`; lists use `ServiceCard`, `TeamCard`, `DentistCard`, `BlogCard`
- [x] New slugs from names and titles (the template's Bulgarian-name slugs are gone)
- [x] Location set to Antalya, Türkiye everywhere; contacts set to +90 242 724 1592 and info@aureliadental.tr; the second email and phone lines removed from the contact cards
- [x] Template leftovers removed (AirOral/AirDent, reddentcare, the (414) numbers, Dr. Maria Ivanova in the JSON-LD)
- [x] jQuery, GSAP and Lenis self-hosted in `public/js/vendor/`; no external scripts left
- [x] Canonical link and absolute og:image URLs, active once `site` is set
- Changes from the live Webflow site: Journal lists all 10 posts (live showed 6); related services and posts leave out the current item; the service form's "Choose service" lists the real services; dentist hours show on two lines

## Open questions / follow-ups
- [ ] Set `site` in `astro.config.mjs` once the production domain is known
- [ ] Legal review of Privacy Policy and Terms: only the city and country names were swapped, and the text still cites GDPR and is not written for Turkish law (KVKK)
- [ ] Dr. Aslı Aslan: the Webflow list card said "Dental Services Executive", the profile says "Periodontist | Gum Health Specialist" (the profile title is used now)
- [ ] Home page App Store and Google Play buttons point to placeholder appstore.com / playstore.com: remove them, or add the real app links
- [ ] Dentist social links are generic placeholders (facebook.com/, linkedin.com/, instagram.com/)
- [ ] Content typos from the CMS, e.g. "ceramicveneers", "braces,predictable", "6months"

## Step 3: Ukrainian language
- [ ] Astro i18n config (en default, uk)
- [ ] Translation strings and a language switcher

## Step 4: Booking (optional)
- [ ] Calendly embed on the contact/booking page

## Later / ideas
- [ ] Optimize assets (Astro `<Image>`, trim the unused `-p-*` responsive variants)
- [ ] Contact + newsletter form backend (Webflow forms only submit on Webflow hosting)
- [x] Demo deploy on Vercel: https://aurelia-astro.vercel.app (project `aurelia-astro`, team "Nico's projects"); every push to `main` deploys
