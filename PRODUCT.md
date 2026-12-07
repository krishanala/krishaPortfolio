# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: people hiring for product / UX design roles** (confirmed: "both, jobs first"). Hiring managers, design leads and recruiters judging whether to interview Krisha for an in-house or agency product/UX role. Inferred, not confirmed: mostly in Malaysia and Singapore (she lives in Subang Jaya and interned with a Singapore studio), often arriving from the résumé PDF or a shared link, often on a phone.
- **Secondary: small businesses that want a website designed and built** (confirmed as the second audience). The Dr. Sharan's Clinic site is the reference case.
- **Maintainer: Krisha herself.** She edits the HTML by hand (see the "HOW TO CUSTOMIZE" comment in index.html), swaps images and resume.pdf, and re-encrypts the private case study with lock-tool.html.

## Product Purpose

Krisha's personal portfolio. It shows who she is, where she has worked, what she has designed and built, and how to reach her, so a hiring visitor can decide to interview her and a prospective client can decide to hire her. Inferred success signal: the visitor reaches her work and a case study, then opens the résumé or gets in touch.

## Positioning

From facts already on the site: an early-career product designer who both designs and builds. She designed and built a live clinic website (including a step-by-step guide that tells each patient when to come in for their blood test and how to prepare), builds Google Apps Script tools, did product-design work at Zensite (Singapore), and came from car sales, which shaped how she presents design work. She holds the Google UX Certificate.

## Operating Context

- Static site, no build step: index.html, case-study-internship.html, lock-tool.html, sky.js, images/, resume.pdf. Shared styles in site.css and shared behaviour in site.js; Archivo self-hosted in fonts/. Browser assets are cache-busted with `?v=` (see README.md).
- Hosted on GitHub Pages from the `main` branch of krishanala/krishaPortfolio (classic branch deploy). Anything merged to `main` goes live.
- Local preview: `python3 serve.py` (no-cache server on localhost:8000).
- The private "Digitizing forms" case study is encrypted (AES-GCM, PBKDF2 600k iterations) into a JSON blob inside index.html. The password is never stored in the repo. The readable draft lives in `private/`, which .gitignore excludes. lock-tool.html is Krisha's own encryption utility; it is not linked from the site.

## Capabilities and Constraints

- **Pages and sections that must keep working:** index.html sections Intro, Experience, Skills, My Work (including the password dialog for "Digitizing forms"), Playground, Reading & watching, Contact; the internship case study page with its back link to `index.html#work`; resume.pdf; lock-tool.html.
- **Theme:** light/dark toggle, stored in localStorage key `theme`, applied before first paint, shared across pages; defaults to the OS preference.
- **Owner constraints (binding):**
  - Change the look; keep the content and every function and link.
  - Internship case study wording stays exactly as written (decision 2026-12-06); only its layout may change.
  - Fonts self-hosted in `fonts/` as woff2 (latin and latin-ext). No Google Fonts.
  - Every changed browser asset is cache-busted with `?v=` set to the first 8 hex characters of the file's SHA-256, updated on every page that loads it in the same edit.
  - No horizontal scroll on any page; the nav never wraps.
- **Undecided / not ready (all a month or more away, per owner):** the Calendar Manager case study, the Playground game, the "what I'm watching" shelf item.

## Brand Commitments

- **Name and title:** "Krisha", "Product Designer". No surname appears on the site today.
- **The universe theme is binding** (owner: "Krisha loves its universe theme; keep it and make it stronger"): sky.js draws one sky that turns slowly around a point below the screen, with scroll adding extra turn like a timelapse; a deep blue day sky with photographic clouds at three depths in light mode; a WebGL Milky Way over a glowing horizon and hills in dark mode; a crossfade between them; both hold still under reduced motion. The site must not adopt the look of the owner's studio site (white paper, green and blue pens).
- **Voice:** first person, warm, plain and personal. Reference lines: the motto "Pick your thoughts the way you pick vegetables at the market…", "Originally from Langkawi, now living in Subang Jaya", "I really like Hannah, she's a strong woman", "Fun little things I've vibe coded, just for the joy of it."
- **Assets:** portrait images/krisha.jpg; the sky imagery in images/sky/.

## Evidence on Hand

- **Experience:** Digital Content Strategist, Dr. Sharan's Clinic (Oct 2025 – present, as on the site); Product Designer (Internship), Zensite (Singapore), Mar–Jun 2024; Product Genius (Sales), Mytukar Sdn Bhd, Mar–Sep 2022 ("Sold 10 cars over 5 months").
- **Work:** Dr. Sharan's Clinic website (live at drsharanclinic.my; images/drsharan-clinic.jpg is the clinic logo, not a site screenshot). Internship case study with images/case-internship-1.jpg, -2.jpg, -3.jpg and card image images/internship.jpg. "Digitizing forms" (encrypted, content not readable without the password). Calendar Manager (one-paragraph description, no images).
- **"Reduced Support Queries by 40%":** the owner confirmed (2026-12-06) that this is real data Krisha can source, so it stays as the case study's headline. The source (baseline, result, time period) is not on the site yet. Until Krisha supplies it, plainly marked placeholders that name exactly what is missing hold its place.
- **Personal:** reading The Deal (Off-Campus) by Elle Kennedy, page 190 of 429, images/reading.jpg; the motto; hobbies (animals, reading, film; learning filmmaking and photography).
- **Credential:** Google UX Certificate.
- **Contact:** email, phone and Instagram as listed in index.html.
- **Absent, do not fabricate:** testimonials, client logos, other metrics, LinkedIn, a listed design tool (e.g. Figma), screenshots of the clinic site, any Calendar Manager or game visuals.

## Product Principles

1. **Work is reachable fast.** Hiring visitors come first: what Krisha designed and built, and how she thinks, must not sit behind everything else.
2. **Nothing invented.** Every figure, quote, client and claim is Krisha's own. A missing fact or image gets a plainly marked placeholder that says exactly what is missing.
3. **The person is part of the case.** Her voice, background and reading life stay; they are evidence of who she is, not filler.
4. **Unfinished things look unfinished.** Items that are not ready are shown honestly and never dressed up as finished work.
5. **Krisha can maintain it.** Plain static files she can edit by hand, with no build step.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast in both themes, including text placed over bright clouds and the Milky Way; visible focus on every control; a real heading outline; reduced motion holds both skies still; a reduced-transparency fallback; touch targets at least 24×24 CSS px.
