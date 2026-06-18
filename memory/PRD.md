# PRD — Abdulla Jabir Personal Website

## Original Problem Statement
Build a modern, ultra-premium luxury personal website for Abdulla Jabir — a prominent Maldivian
entrepreneur, resort developer and business leader. Convey prestige, sophistication and credibility
while telling his entrepreneurial journey and his legal vindication by the Supreme Court of the Maldives.
Editorial/cinematic luxury aesthetic (high-end fashion house × Forbes profile × luxury resort branding).
Required interactive components: interactive island holdings map (category filtering), interactive
timelines (biography + vindication), media gallery with lightbox + video, contact form with validation,
press kit download, multi-language structure (EN primary + Dhivehi), SEO + schema, WCAG 2.1 AA.

## User Choices (gathered)
- Scope: polished core first (Home, About, Portfolio, Island Holdings + map, Vindication, Media, Contact).
- Contact form: store submissions in MongoDB (NO email integration).
- Language: English only for now; structure ready for Dhivehi.
- Content: 5 reference files provided (philanthropy x3, gallery, testimonials); more to come. Used provided
  content + crafted polished, brand-voice placeholder content for the rest.
- Images: high-quality royalty-free luxury/Maldives stock (Unsplash + Pexels), visually verified. Real
  photos (Playbook link is gated) to be uploaded by user later.

## Architecture
- Frontend: React (CRA + craco), react-router-dom v7, framer-motion (scroll reveals/parallax),
  lenis (smooth scroll, disabled on prefers-reduced-motion), Tailwind. Content in `src/data/*`.
  Theme: deep maritime dark (#050B14) + champagne gold (#D4AF37); fonts Cormorant Garamond + Outfit.
- Backend: FastAPI + MongoDB (motor). Routes under `/api`: `POST /api/contact`, `GET /api/contact`.
- Pages: Home, About, Portfolio, Islands, Vindication, Philanthropy, Recognition, Media, Contact, NotFound.
- Reusable components: Navbar (mega-menu + mobile + language toggle), Footer, Layout (skip-link,
  scroll progress, smooth scroll), PageHero, Reveal, SectionHeading, IslandMap, Timeline, Gallery, VideoGrid.

## Core Requirements (static)
- Fully responsive, mobile-first; cinematic motion respecting reduced-motion.
- Interactive: island map (filter + marker→detail), timelines, gallery lightbox, video modal, contact form.
- Press kit download; SEO meta + Person JSON-LD; WCAG 2.1 AA (skip link, focus states, single h1, alt text).

## Implemented (2026-06-18)
- All 9 core pages + 404, fully styled luxury editorial design. ✅
- Interactive island map with tourism/agriculture/development filtering + detail panel. ✅
- Biography + Vindication animated timelines. ✅
- Media gallery (category filter + lightbox w/ prev/next/keyboard) + video library (modal player). ✅
- Contact form (react-hook-form + zod) → stores in MongoDB; inline validation + success panel + toast. ✅
- Press kit downloadable (.txt) at /press-kit/abdulla-jabir-press-kit.txt. ✅
- EN/DV language toggle scaffold (LanguageContext), SEO component + schema, skip-to-content, scroll progress. ✅
- Tested end-to-end: backend 10/10 pytest, frontend all flows pass, zero console errors. ✅

## Backlog / Remaining (prioritized)
- P1: Replace stock imagery with Mr. Jabir's real photographs (await user upload).
- P1: Build remaining sub-pages from full architecture (Future Vision, Contributions, individual island
  pages, Tourism sub-brand pages J Hotels/Yacht Tours/Safari Fleet detail pages, Press Kit as PDF).
- P1: Populate Dhivehi (dv) translations now that the structure exists; add RTL polish.
- P2: Replace placeholder testimonials/news/legal documents with verified, consented content.
- P2: Real email notifications for contact form (Resend/SendGrid) + simple admin auth for GET /api/contact.
- P2: Video library with real production footage (YouTube/Vimeo or hosted mp4).
- P3: Lighthouse pass / image CDN sizing, structured data per page, sitemap.xml + robots.txt.

## Next Tasks
1. Await user's real photos + remaining content files; swap imagery and copy.
2. Expand to full site architecture (Future Vision, Contributions, island detail pages).
3. Add Dhivehi content + RTL refinements.
