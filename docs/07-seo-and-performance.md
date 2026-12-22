# 07. SEO and Performance Strategy

## 7.1 Technical SEO Implemented
- Per-page `<title>`, meta description, canonical URLs, Open Graph, and Twitter Card metadata (`src/lib/seo.ts`).
- `sitemap.xml` (`src/app/sitemap.ts`) and `robots.txt` (`src/app/robots.ts`) generated at build time (with `/admin/` disallowed from indexing).
- Structured Data (JSON-LD): `NGO` Organisation schema on root layout and `Article` schema on news detail pages.
- Semantic HTML5 landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`) and descriptive `alt` text on all images.

## 7.2 Target Search Phrases
- Habitat for Humanity Zambia
- Affordable housing in Zambia
- Housing development Zambia
- Community development Zambia
- Water and sanitation projects Zambia
- Volunteer opportunities Zambia
- Corporate social responsibility Zambia
- Housing partnerships Zambia

## 7.3 Performance & Low-Bandwidth Optimisation
- Static Site Generation (SSG) ensures pre-rendered HTML with minimal client-side JavaScript.
- Native `loading="lazy"` on below-the-fold imagery and lightweight SVG branding (`hfhz-logo.svg`).
- Next.js `next/font/google` self-hosts Inter and Manrope subsets with `display: "swap"` to prevent layout shifts.
