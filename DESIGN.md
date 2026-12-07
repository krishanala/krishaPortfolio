---
name: Krisha
description: A product designer's portfolio set as the opening titles of a film shot on her own turning sky.
colors:
  band: "#05070f"
  band-raised: "#10141e"
  ink: "#f5f1e9"
  ink-soft: "#b9b2a5"
  rule: "#323845"
  horizon-gold: "#f29e42"
  error: "#ffa494"
  sky-day-top: "#0a4a8f"
  sky-day-mid: "#4a90d2"
  sky-day-low: "#d9edf9"
  sky-night-top: "#03050e"
  sky-night-mid: "#090a1a"
  sky-night-low: "#170c1f"
typography:
  display:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(min(3.75rem, (100vw - 2 * var(--gutter)) / 4.25), 12vw, 9rem)"
    fontWeight: 850
    lineHeight: 0.867
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(min(2.375rem, (100vw - 2 * var(--gutter)) / 7.6), 6.5vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 125"
  headline-case-study:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(2.125rem, 4.4vw, 3.625rem)"
    fontWeight: 820
    lineHeight: 1.12
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(1.5rem, 2.8vw, 2.25rem)"
    fontWeight: 760
    lineHeight: 1.42
    letterSpacing: "-0.012em"
    fontVariation: "'wdth' 112"
  title-sm:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(1.3rem, 2vw, 1.625rem)"
    fontWeight: 760
    lineHeight: 1.42
    letterSpacing: "-0.012em"
    fontVariation: "'wdth' 112"
  credit-title:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.5rem)"
    fontWeight: 720
    lineHeight: 1.25
    fontVariation: "'wdth' 112"
  body:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontVariation: "'wdth' 100"
  body-lg:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(1.125rem, 1.6vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.55
    fontVariation: "'wdth' 100"
  quote:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(1.5rem, 3.1vw, 2.625rem)"
    fontWeight: 480
    lineHeight: 1.3
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 100"
  label:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 620
    lineHeight: 1.7
    letterSpacing: "0.14em"
    fontVariation: "'wdth' 75"
  label-action:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 660
    lineHeight: 1.2
    letterSpacing: "0.12em"
    fontVariation: "'wdth' 75"
  label-slate:
    fontFamily: "Archivo, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 620
    lineHeight: 1
    letterSpacing: "0.16em"
    fontVariation: "'wdth' 75"
rounded:
  none: "0"
spacing:
  bar: "3.5rem"
  slate: "2.25rem"
  gutter: "clamp(1.25rem, 4.5vw, 4rem)"
  scene-gap: "clamp(6rem, 18vh, 12rem)"
  target: "2.75rem"
  wrap-max: "84rem"
components:
  strip:
    backgroundColor: "{colors.band}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.12em 0.42em"
  action:
    backgroundColor: "{colors.band}"
    textColor: "{colors.ink}"
    typography: "{typography.label-action}"
    rounded: "{rounded.none}"
    padding: "0.65rem 1rem 0.65rem 1.1rem"
    height: "{spacing.target}"
  action-hover:
    backgroundColor: "{colors.horizon-gold}"
    textColor: "{colors.band}"
  action-lead:
    backgroundColor: "{colors.horizon-gold}"
    textColor: "{colors.band}"
    typography: "{typography.label-action}"
    rounded: "{rounded.none}"
    padding: "0.65rem 1rem 0.65rem 1.1rem"
    height: "{spacing.target}"
  action-lead-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.band}"
  action-disabled:
    backgroundColor: "{colors.band-raised}"
    textColor: "{colors.ink-soft}"
  top-band:
    backgroundColor: "{colors.band}"
    textColor: "{colors.ink}"
    height: "{spacing.bar}"
    padding: "0 {spacing.gutter}"
  nav-link:
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
    height: "{spacing.bar}"
  nav-link-active:
    textColor: "{colors.horizon-gold}"
  slate:
    backgroundColor: "{colors.band}"
    textColor: "{colors.ink}"
    typography: "{typography.label-slate}"
    height: "{spacing.slate}"
  field:
    backgroundColor: "{colors.band-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.65rem 0.85rem"
    height: "{spacing.target}"
  placeholder:
    backgroundColor: "{colors.band}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1rem"
  dialog:
    backgroundColor: "{colors.band}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(1.25rem, 4vw, 2.25rem)"
    width: "min(37.5rem, 100% - 2rem)"
  still:
    backgroundColor: "{colors.band}"
    rounded: "{rounded.none}"
---

# Design System: Krisha

## Overview

**Creative North Star: "Opening Titles"**

The portfolio is the opening of a film shot on Krisha's own sky. The sky that sky.js draws, photographic clouds by day and a WebGL Milky Way over glowing hills by night, turning slowly around a pivot below the screen, is the picture. Nothing covers it with frosted panels. Two solid letterbox bands in near-black ink frame it: a top band carrying the wordmark, the sections and the Day/Night switch, and a bottom slate naming the scene you are in, with a gold playhead along its top edge. The scroll is the reel.

Every word that crosses the sky sits on a tight ink strip, like a burned-in subtitle, so it reads over the brightest cloud and the densest stars alike. One family, Archivo variable, does every job by changing width: expanded and heavy for titles, semi-condensed tracked capitals for credits, normal width for reading. One accent, horizon gold, lifted from the glow behind the hills in the night shader, appears only on bands and plates. Corners are square; there are no shadows and no blur. Motion is cuts, never slides.

Day and Night share the same bands, plates, ink and gold; the theme changes only the sky behind them. Rejected outright: frosted cards over a backdrop, panels, card grids, chips, pills, numbered sections, labels above headings, and the owner's studio look (white paper, green and blue pens).

**Key Characteristics:**
- The sky is the picture; ink bands frame it like a letterboxed film.
- Text on the sky always sits on a letter-tight band-ink strip.
- One variable family, three widths: 125% titles, 75% credits, 100% reading.
- One accent, horizon gold, only on ink.
- Square corners, no shadows, no blur; a single translucent surface (the dialog backdrop).
- Cuts, never slides: titles cut in on opacity alone; hovers switch instantly.

## Colors

A night-ink palette: warm off-white type and one horizon gold on bands tinted from the sky shader's zenith, over a sky that is the only colour field.

### Primary
- **Horizon Gold**: the one accent, taken from the glow behind the hills. Fills the lead action and every hovered action and reel credit, marks the active nav item (label plus 3px bar), the slate's scene name and playhead, action icons, link underlines, `::selection`, the scrollbar thumb, the book meter fill, the dashed placeholder border and the focus ring. It sits only on band ink or as a fill with band-ink type on it.

### Neutral
- **Zenith Ink** (band): the night sky at the zenith. Top band, slate, every strip, stills' frames, the motto band, the dialog, the meter track, and the 7px focus halo.
- **Raised Ink** (band-raised): one step up from Zenith Ink for fields, inline code and the disabled action.
- **Bone** (ink): all primary type on ink, and the lead action's hover fill.
- **Dust** (ink-soft): credits, inactive nav labels and the switch label, field and track borders, dialog lede.
- **Slate Rule** (rule): hairlines on ink only: the mobile menu's top edge and row dividers, the dialog border and head divider.
- **Ember** (error): the wrong-password message and the lock tool's error status. Never decorative.

### Sky fallback
- **Day Sky** (sky-day-top, sky-day-mid, sky-day-low) and **Night Sky** (sky-night-top, sky-night-mid, sky-night-low): a three-stop vertical gradient shown before sky.js draws, or if it cannot. `[data-theme="dark"]` swaps these six values and nothing else.

### Named Rules
**The Gold Only On Ink Rule.** Horizon gold never touches the sky directly. It appears on a band, on a strip, or as a fill under band-ink text.

**The One Ink For Both Skies Rule.** Bands, plates, type and accent are identical in Day and Night. A theme is a sky, not a palette.

## Typography

**Display Font:** Archivo variable (wght 100–900, wdth 62–125), self-hosted as latin and latin-ext woff2, falling back to system-ui
**Body Font:** Archivo at 100% width
**Label Font:** Archivo at 75% width, uppercase, tracked

**Character:** One family played at three widths gives a film-title hierarchy without a second face: wide and heavy reads as a main title, narrow tracked capitals read as a credit roll, normal width reads as dialogue.

### Hierarchy
- **Display** (850, wdth 125%, line-height 0.867): the name as the opening title, on an inline-block plate whose edges sit about 0.1em from the letters. The minimum is capped by screen width (`/ 4.25`) so the plate never overflows at large default text sizes.
- **Headline** (800, wdth 125%, line-height 1.12): section titles, also width-capped at the minimum; balanced wrapping. On the case study the section headline steps down (minimum `/ 8.1`, max 3.75rem).
- **Headline, case study** (820, wdth 118%): the case study's own title, max 19em wide.
- **Title** (760, wdth 112%, line-height 1.42): scene (project) titles; **Title, small** for secondary projects. Credit titles (720, wdth 112%) name jobs in the credit roll.
- **Body** (400, 1.0625rem, line-height 1.55): reading text on strips, capped at 36rem (34rem for the large variant, 38rem for line lists). Wrapping is `pretty`.
- **Quote** (480, line-height 1.3): the motto, 30ch, centred, gold curly quotes.
- **Label** (620, 0.8125rem, wdth 75%, tracking 0.14em, uppercase): credits, nav, switch, form labels. Actions use 660 at 0.875rem and 0.12em; the slate uses 0.75rem at 0.16em. Bold words inside line lists become gold 650 credit caps.

### Named Rules
**The Three Widths Rule.** Hierarchy is carried by width as much as size: 125% titles, 112–118% sub-titles, 100% reading, 75% credits. No second typeface.

**The Credit Follows The Title Rule.** Credit lines sit under or beside the thing they credit, never above a heading as a kicker.

## Layout

The page is a sequence of scenes separated by open sky. Content sits in a wrap (screen minus two gutters, max 84rem). Each scene section carries the scene gap as bottom padding, so a jump lands on its title and the sky window follows. A fixed top band (3.5rem) and a fixed bottom slate (2.25rem, plus the safe-area inset) frame every screen; scroll padding clears both.

The opening fills the first screen with the sky's centre left empty: the title, credit line and actions in the lower third on the left, the reel of project credits on the right. Below 45em the reel is dropped and the title column runs full width. A container query on the title column (below 25rem) breaks the credit line before the place name and drops the separator dot, so no line ends on a dot.

Scenes pair a 16:9 still with its caption (7fr / 5fr from 56.25em); credit rows set keys right-aligned against values (1fr / 1.55fr). Breakpoints are in em so a larger default text size gets the narrower layout sooner: 68.749em (nav folds into a menu), 56.25em (two-column scenes, credits, results), 44.999em (phone opening), 43.75em (book shelf beside its text), 29.999em (password row stacks), 23.749em (switch drops "Day"), 19.999em (switch keeps only its track).

### Named Rules
**The No Sideways Scroll Rule.** No page scrolls horizontally at any width or text size. Title minimums are capped by screen width, long words break, and the nav folds rather than wraps.

## Elevation & Depth

Flat. The only depth is the real one: ink bands and plates in front of the sky. There are no shadows, no blur, no glass. `box-shadow` appears only as a ring device (the focus halo, and the hairline outline on the line action), never as elevation. The dialog backdrop (band-tinted at 80%) is the single translucent surface, and it turns solid ink under `prefers-reduced-transparency`.

### Named Rules
**The Plate Not Panel Rule.** Ink is applied as tight strips around words, or as full-width bands. Never as a frosted card floating over the sky.

## Shapes

Square corners everywhere (0) including buttons, fields, the switch, the dialog and stills. Borders are 1.5px solid for controls, 1px for hairlines on ink, 1.5px dashed gold only for placeholders. Stills are ink frames at 16:9 (16:10 on the case study, 1:1 portrait, 331:500 book cover) with the picture contained, pillarboxed like 4:3 film in a wide gate. Icons are authored 16-unit SVGs, stroke 1.8, square caps, drawn in currentColor.

## Components

### Strips
The burned-in subtitle. An inline band-ink plate around the words, cloned across line breaks so every wrapped line gets its own plate. Each type role tunes the strip's padding; the display title uses an inline-block plate so its edges follow line-height.

### Buttons (actions)
- **Shape:** square (0), minimum 2.75rem tall, credit-cap label with an optional 16-unit icon in gold.
- **Default:** band ink with bone label.
- **Lead:** gold fill with band-ink label and icon; hover turns it bone.
- **Line:** default plus an inset 1.5px dust hairline (lock tool).
- **Hover / Focus:** instant switch to gold fill and band-ink label; no transition. Disabled is raised ink with dust label.

### Inputs / Fields
- **Style:** raised ink, 1.5px dust border, square, 2.75rem minimum.
- **Focus:** border turns gold with the gold outline at 2px offset (no ink halo inside a band-ink surface).
- **Error:** an Ember message line below the field; the field itself does not change colour.

### Navigation
- **Desktop:** credit-cap labels in dust at full band height; hover bone; the current section gold with a 3px gold bar along the band's bottom edge. Labels never wrap.
- **Mobile (below 68.749em):** a square Menu button (gold fill when open) drops a full-width ink panel under the band; links are 1.375rem, wdth 112%, 700, separated by rule hairlines. The current section is gold with a 3px gold underline at 0.3em offset. No side stripe.
- **Day/Night switch:** square track with a 1.5px dust border; bone thumb for Day, gold thumb for Night; the active word turns bone.

### Slate
The bottom band names the current scene in slate caps, scene key in gold, with a 2px gold playhead along its top that scales with scroll progress. It switches when a scene's top passes 55% of the screen height.

### Reel
The opening's right column: project titles set as right-aligned credits, each on a strip with a dust credit key. Hover swaps the strip to gold with band-ink type, instantly.

### Stills
Ink-framed pictures, contained and pillarboxed. When the file is missing, a credit-cap line says so and names the missing path in gold.

### Credits, motto, shelf
Credit rows pair right-aligned keys with titled values and line lists. The motto is a full-width band-ink band with the quote centred. The book shelf pairs a cover still with a gold-on-ink meter (3px ink padding).

### Placeholder
Anything still missing says exactly what is missing: a band-ink box with a 1.5px dashed gold border, a gold credit-cap key ("Placeholder: …") and a plain sentence.

### Dialog
Band-ink, square, 1px rule border, a heading at wdth 118% over a rule divider, and a 2.75rem square close button with an authored SVG cross (gold fill on hover).

### Focus
A 2px gold outline at 3px offset plus a 7px band-ink ring, so it reads over cloud and night. Inside the top band the outline insets (−3px) and the ring is dropped.

### Motion
Section titles cut in with a 120ms linear opacity-only transition as they arrive; nothing travels. Hovers switch instantly. With reduced motion there are no cuts and both skies hold still; smooth scrolling is only enabled without that preference.

## Do's and Don'ts

### Do:
- **Do** put every word that crosses the sky on a band-ink strip (`box-decoration-break: clone`).
- **Do** keep horizon gold as the only accent, and only on ink bands, plates and fills.
- **Do** carry hierarchy with Archivo's width axis: 125% titles, 75% tracked capitals for credits, 100% for reading.
- **Do** keep the universe sky (day clouds, night Milky Way, slow turn around a pivot below the screen) as the picture behind every page except the lock tool.
- **Do** mark any missing fact or image with a plainly worded placeholder that says exactly what is missing.
- **Do** keep the case-study wording exactly as written; only its layout may change.
- **Do** self-host fonts in fonts/ as latin and latin-ext woff2.
- **Do** cache-bust every changed browser asset with `?v=` set to the first 8 hex characters of its SHA-256, on every page that loads it, in the same edit.
- **Do** keep touch targets at least 2.75rem and focus visible with the gold-and-ink ring.

### Don't:
- **Don't** invent figures, quotes, clients, metrics or claims about Krisha.
- **Don't** cover the sky with frosted panels, cards, chips or pills, or use blur or shadows for depth.
- **Don't** round corners.
- **Don't** set labels above headings or number sections.
- **Don't** animate with slides or travel; cut, on opacity only.
- **Don't** adopt the owner's studio look (white paper, green and blue pens).
- **Don't** load Google Fonts or any remote font.
- **Don't** let any page scroll sideways, or let the nav wrap.
- **Don't** let the Day/Night theme change anything but the sky.
