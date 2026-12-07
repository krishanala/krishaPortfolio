# Krisha — portfolio

Krisha's personal portfolio: who she is, where she has worked, what she has designed and built, and how to reach her.

Live at **https://krishanala.github.io/krishaPortfolio/**, published by GitHub Pages from the `main` branch. Anything merged into `main` goes live.

## The pages

| Page | What it is |
|---|---|
| `index.html` | The portfolio: Intro, My Work, Playground, Experience, Skills, an intermission about Krisha, Reading & watching, and Contact. Includes the password-protected "Digitizing forms" case study. |
| `case-study-internship.html` | The internship case study (navigation redesign for an audio-visual tech brand). |
| `lock-tool.html` | Krisha's own tool for encrypting the private case study. Not linked from the site, and kept out of search results. |
| `resume.pdf` | The résumé the "View résumé" links open. |

## How it looks, and why

The site is built like the opening of a film shot on Krisha's own sky.

- **The sky is the picture.** `sky.js` draws one sky that turns slowly around a point below the screen, and scrolling adds a little extra turn, like a timelapse. Day mode shows a deep blue sky with photographed clouds at three depths. Night mode shows the Milky Way over a glowing horizon and hills, drawn with WebGL. Switching between them crossfades.
- **Two ink bands frame it**, like a letterboxed film. The top band carries the name, the sections and the Day/Night switch. The bottom band is the slate: it names the section ("scene") you are in, and a thin gold playhead shows how far down the page you are.
- **Text sits on ink strips**, like burned-in subtitles, so it stays readable over the brightest cloud and the Milky Way alike. In the HTML, that is any text wrapped in `<span class="s">…</span>`.
- **One typeface, Archivo** (variable width and weight): wide and heavy for titles, narrow spaced capitals for credits, normal width for reading.
- **One accent colour, horizon gold** (`#f29e42`), taken from the glow behind the hills in the night sky. The ink (`#05070f`) is the night sky at its darkest.
- **Square corners, no shadows, no blur.** Section titles cut in as they arrive, and hover states switch instantly: cuts, never slides.
- With **reduced motion** turned on in the visitor's system settings, both skies hold still and nothing cuts in.

## Files

```
index.html                    the portfolio (its HOW TO CUSTOMIZE comment explains editing)
case-study-internship.html    internship case study
lock-tool.html                encryption tool for the private case study
site.css                      all styles, shared by the three pages
site.js                       shared behaviour: Day/Night switch, slate, menu, section tracking
sky.js                        the sky (settings in the CONFIG block at the top)
fonts/                        Archivo, self-hosted (archivo-latin.woff2, archivo-latin-ext.woff2, OFL.txt)
images/                       photos and project pictures; images/sky/ holds the cloud photos
resume.pdf                    the résumé
serve.py                      local preview server
_config.yml                   keeps README, PRODUCT and DESIGN off the live site
PRODUCT.md                    who the site is for and the rules it follows
DESIGN.md                     the design system as built
private/                      readable draft of the private case study (never committed)
```

## Preview it on your computer

```bash
python3 serve.py
```

This opens http://localhost:8000 with caching turned off, so a refresh always shows your latest edits.

## Editing

Start with the **HOW TO CUSTOMIZE** comment near the top of `index.html`: it covers images, every section, the résumé, the case study and the password. Three habits keep the look intact:

1. When you add text that sits on the sky, wrap it in `<span class="s">…</span>`. Copying a nearby line is easiest.
2. If a project picture is missing, its frame says which file it is waiting for. Add the file with that exact name.
3. After changing `site.css`, `site.js`, `sky.js` or a font, update its cache-buster (see below).

## Cache-busting

Each stylesheet, script and font is loaded with a `?v=` number, for example `site.css?v=1a2b3c4d`. The number is the first 8 characters of the file's SHA-256 fingerprint. When a file changes, its number changes, so visitors' browsers fetch the new copy instead of an old one.

After you change a file, print its new number:

```bash
sha256sum site.css | cut -c1-8
```

Then replace the old number everywhere the file is loaded:

| File | Loaded from |
|---|---|
| `site.css` | `index.html`, `case-study-internship.html`, `lock-tool.html` |
| `site.js` | `index.html`, `case-study-internship.html` |
| `sky.js` | `index.html`, `case-study-internship.html` |
| `fonts/archivo-latin.woff2` | `site.css`, and the `preload` line in all three pages |
| `fonts/archivo-latin-ext.woff2` | `site.css` |

A font change also changes `site.css`, so update the font's number first, then `site.css`'s.

## The private case study

"Digitizing forms" is encrypted (AES-GCM, with the key made from the password by PBKDF2 at 600,000 rounds) and stored as scrambled data inside `index.html`. Visitors who have the password can read it on the page; nobody else can, including anyone reading the page source. The password is not stored anywhere in this repository.

To change the case study or its password, open `lock-tool.html` in your browser, encrypt the new content, and paste the result into `index.html` as the tool describes.

## Accessibility

- Every control can be reached with the keyboard and shows a gold focus ring.
- Headings follow a proper outline.
- Every line of text meets WCAG AA contrast in both Day and Night, including over bright clouds.
- Reduced motion holds the sky still. Reduced transparency makes the password dialog's backdrop solid.
- The pages never scroll sideways, and the section links fold into a menu on narrower screens.
- The layout follows the visitor's own text size: with a larger default font, the section links fold into the menu sooner. Text up to double size works on every screen from 480px wide.

## Fonts

Archivo by the Archivo Project Authors (Omnibus-Type), licensed under the SIL Open Font License 1.1 (`fonts/OFL.txt`). The files are the variable "wdth" builds from Fontsource (`@fontsource-variable/archivo` 5.3.0), split into Latin and Latin Extended.
