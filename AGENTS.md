# AGENTS.md

Aurelia Dental: a marketing site for a premium dental clinic in Antalya, built with Astro.
The design comes from the Webflow export in `aurelia-dental.webflow/`.

## Rules

- Work in steps. Finish one step from `TASKS.md`, update it, then **ask the user before starting the next step**.
- `aurelia-dental.webflow/` is the **read-only design source**. Copy from it and never edit it.
- Keep it simple: static output, no UI framework (React and so on) unless a task needs one.
- Keep the Webflow class names, `data-w-id` and other `data-*` attributes: `webflow.js` interactions depend on them.
- Every page passes its Webflow page id as `wfPage` to `Base`, which interactions also need.
- Webflow markup may contain `{` or `}`: escape them in `.astro` files. Inline scripts and styles need `is:inline`.
- Wrap new visible text in `t()` and internal links in `l()`, and add uk and tr strings. The build warns `[i18n] missing` for untranslated text; changing English text changes its key.
- Update `TASKS.md` when a task is done or new work turns up.

## Stack

- Astro (static output), Node >= 22
- Commands: `npm run dev`, `npm run build`, `npm run preview`
- Run the dev server in the background: `astro dev --background` (`astro dev stop|status|logs`)

## Deploy

- Vercel project `aurelia-astro` linked to github.com/mavpy/aurelia-astro (public repo; the Hobby plan can't link private org repos)
- Every push to `main` deploys to production: https://aurelia-astro.vercel.app
- Team-scoped `*-nicos-projects-*.vercel.app` URLs sit behind Vercel login; share the short domain

## Structure

```text
src/pages/[...lang]/ localized routes (`/x`, `/uk/x`, `/tr/x`); English-only pages sit directly in src/pages/
src/layouts/Base.astro     <head>, meta, Webflow attrs, scripts (props: title, description, wfPage, bodyClass)
src/components/     Nav.astro (variant base|transparent), Footer.astro, LangSwitcher.astro, cards: ServiceCard, TeamCard, DentistCard, BlogCard
src/content/        services/, dentists/, posts/ (Markdown; frontmatter fields + Webflow rich text HTML as the body)
                    translations in <collection>/{uk,tr}/<same name>.md: translated fields and body only
src/i18n/           uk.json, tr.json: UI strings keyed by the English text
src/lib/i18n.ts     i18n(Astro.currentLocale) -> t('English text'), l('/internal-link')
src/content.config.ts  collection schemas
src/lib/content.ts  ordered(name, locale): translated entries sorted by `order`; entryPaths(name) for detail routes
public/             static assets served as-is (css, js, js/vendor, images, images/cms, fonts, videos)
aurelia-dental.webflow/  original Webflow export (reference only)
```

## Webflow export notes

- Pages: index, about, services, detail_services, dentist, detail_dentist, blog, detail_post,
  faq, contact-us, 401, 404, utility-pages/* (privacy, terms, licenses, style-guide, instructions).
  Skip `home-old.html` and `home---test.html`.
- CSS: `css/normalize.css`, `css/webflow.css`, `css/aurelia-dental.webflow.css`
- JS: jQuery 3.5.1 (CDN), `js/webflow.js` (interactions), GSAP 3.15 + ScrollTrigger + SplitText (CDN), Lenis (CDN)
- `webflow.js` needs the `data-wf-page` / `data-wf-site` attributes on `<html>` for interactions to work.
- Fonts: Bricolage Grotesque, Inter, Manrope, Playfair Display (local files in `fonts/`)
- Assets: about 77 MB (images in avif/webp, hero videos in mp4/webm, a Lottie nav menu in `documents/`)
- The `detail_*` CMS templates are now `src/pages/[...lang]/{services,dentist,post}/[slug].astro`. The export had no CMS data, so the content was imported from the live site (aurelia-dental.webflow.io).
- Clinic facts: Antalya, Türkiye · +90 242 724 1592 · info@aureliadental.tr

## Planned features

- Calendly booking embed (maybe)

## Docs

- <https://docs.astro.build>
- Routing: <https://docs.astro.build/en/guides/routing/>
- Content collections: <https://docs.astro.build/en/guides/content-collections/>
- i18n: <https://docs.astro.build/en/guides/internationalization/>
