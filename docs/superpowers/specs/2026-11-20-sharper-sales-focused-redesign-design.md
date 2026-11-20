# Lake Havasu Stampede - Sharper, Sales-Focused Redesign

**Date:** 2026-11-20
**Author:** bg
**Status:** Design approved, pending user review before planning

## Problem

The current home page reads as dull. Three contributing causes, in order of impact:

1. **Flat typography** - everything is one uppercase display face at similar sizes, no editorial contrast between huge headlines, small metadata, and body text.
2. **Washed color** - the recent switch from cream to white, plus a bright orange-terracotta accent that doesn't match the logo's deep wine red, leaves the palette feeling muted.
3. **Sections blur together** - most sections share the same white background divided by 2px hairlines, so the eye gets no rhythm.

On top of the visual problems, the site does not aggressively promote the event. There is no CTA in the hero, no sticky conversion path, and the information architecture reads as editorial rather than sales. The redesign must do both jobs at once: look sharper AND sell tickets.

## Design direction

**Modern sports-brand aesthetic.** Compressed condensed display type, true black inked sections, one aggressive accent color pulled from the official logo, mono eyebrows for metadata, hard color-block section boundaries, dates and numbers treated as display elements. Every section earns its scroll by answering a buyer question and nudging toward the ticket purchase.

Rodeo-poster and desert warmth are preserved through the Sand background in alternating sections and the deep wine Blood accent, but the surrounding typography and section architecture carry the "sports launch page" voice.

Rules that still hold (from user memory):
- No icons, no gradients, no shadcn-template SaaS look.
- No em dashes or en dashes in copy - plain hyphens only.
- Editorial / photography-first where it serves the sell.

## Palette

Replaces the current six-color system (terracotta, turquoise, cream, sand, charcoal, ochre). Tuned to match the real logo colors confirmed by image analysis of `docs/Havasu/LHS-LOGO1.avif` (black silhouette + deep wine red + white).

```
Ink     #0A0A0A   True black. Section backgrounds, primary type on Bone/Sand.
Bone    #FFFFFF   White. Default section background, type on Ink.
Sand    #F2E8D5   Warm desert neutral. Mid-rhythm section background only.
Blood   #8B1A1A   Deep wine red from the logo. Single aggressive accent.
```

**Dropped:** terracotta (too orange vs. logo), turquoise (never earned its spot), ochre (redundant).

**Usage rules:**
- Section backgrounds cycle through Bone / Sand / Ink to create rhythm. No two adjacent sections share a background.
- Blood is used only on CTAs, key numerals (countdown, dates), display headlines when a section calls for it, and hard color-block slabs. Never as a soft tint, wash, or transparent background.
- Ink backgrounds get Bone type. Bone and Sand backgrounds get Ink type. Blood sits on Bone or Sand only, never on Ink (contrast ratio too tight).

## Typography

Three faces, three roles, loaded from Google Fonts via `next/font`:

```
Display   Anton                 uppercase, extremely condensed, single black weight.
                                H1, H2, hero headline, countdown numerals, section titles,
                                dates when treated as display elements.

Body      Inter                 weight 400 paragraphs, 500 buttons/links.
                                All paragraph text, nav, FAQ answers, schedule details.

Mono      JetBrains Mono        uppercase, size 12-14px, letter-spacing 0.2-0.3em.
                                Eyebrows, metadata labels, section numbers, day markers.
```

**Example scale, one section:**

```
Mono eyebrow         12px   tracked 0.3em   uppercase
Anton section head   96px desktop / 56px mobile   line-height 0.85
Inter body           16-18px   line-height 1.6
```

The compressed Anton display sitting on top of a small mono eyebrow is the signature move that carries most of the "sharper and clearer" feel.

## Information architecture

Reorder so every block maps to a buyer question. Current order (12 sections) stays largely the same with one critical fusion and a new sticky bar.

```
Position  Block                       Background   Buyer question answered
--------  --------------------------  -----------  --------------------------------------
sticky    Date + Tickets bar          Bone         How do I buy, right now?
1         Hero                        Photo + Ink  Should I care? When? Where do I buy?
2         Countdown + Tickets fused   Ink          How soon? One-click purchase.
3         At-a-glance                 Sand         What exactly is this?
4         About                       Bone         Who are these people?
5         Schedule                    Bone         What will I see across 3 nights?
6         Gallery                     Ink          What does it feel like?
7         Sponsors                    Sand         Is this legit?
8         Vendor + RV                 Bone         How do I plan the trip or get involved?
9         Social                      Ink          Is this alive, is it happening?
10        FAQ                         Sand         Answer my remaining doubts.
11        Contact                     Bone         Let me reach out, or buy one more time.
```

Changes from current order:
- Countdown and Tickets collapse into one Ink-backed block (urgency + action in the same frame).
- Hero gets its first CTA ever.
- Gallery moves above Sponsors (emotional sell before credibility payoff).

## Sticky ticket bar (new global component)

Fixed to top of viewport on every page, visible from scroll pixel 1.

**Desktop (48px tall):**
```
[mark]  LAKE HAVASU STAMPEDE  ·  MARCH 19-21, 2027           [ GET TICKETS -> ]
        ^ Anton 14px uppercase, Ink                            ^ Blood slab button, Bone type, Anton 14px
```

**Mobile (48px tall):**
```
[mark]  MAR 19-21                                             [ TICKETS -> ]
```

- Background: Bone with a 1px Ink underline.
- No shadow, no blur, no transparency.
- Main nav moves into the hamburger drawer on mobile; desktop nav appears as a secondary row below the bar when scrolled to top, and absorbs into the bar on scroll.
- Button links to `https://seatmaxx.com/e/lake-havasu-stampede/lake-havasu-stampede-2027-xpz7`.

## Hero (redesigned)

Keep the full-bleed action photo at 85vh (min 600px). Replace everything on top.

```
Background: /images/hero.avif, object-fit cover
Overlay:    Ink at 35% opacity (readability without washing out the photo)

Content stack, left-anchored, bottom 40% of the hero:

  PRCA SANCTIONED RODEO               Mono 12px, Bone, letter-spacing 0.3em
                                      (12px bottom margin)

  LAKE HAVASU                         Anton, clamp(4rem, 10vw, 10rem), Bone,
  STAMPEDE                            line-height 0.85
                                      (24px bottom margin)

  MARCH 19 . 20 . 21 . 2027           Anton, clamp(1.5rem, 3vw, 3rem), Blood
  LAKE HAVASU ROUGH RIDERS ARENA      Mono 12px, Bone/80, letter-spacing 0.2em
                                      (32px bottom margin)

  [ GET TICKETS ]  SEE THE SCHEDULE   Blood slab + Bone ghost link
```

Primary CTA is a Blood rectangle, Anton 16px, 20px vertical / 32px horizontal padding, no rounding. Secondary is Bone text on no fill, Mono 12px, with a 2px Bone underline on hover. Secondary anchors to `#schedule`.

The headline and date get roughly equal visual weight, which is a deliberate shift from the current hero where the city name dominates and the date is a tag beneath it.

## Countdown + Tickets fused block

Replaces both the current Countdown section and the standalone Tickets block. Ink background, full-bleed, ~80vh.

```
Centered content stack, max-width 1200px:

  01  :  14  :  32  :  08           Anton, clamp(5rem, 14vw, 14rem), Blood,
  DAYS  HOURS  MINS  SECS           tabular-nums, line-height 0.85
                                    Mono 14px labels, Bone/70, tracked 0.2em, below each numeral

  (64px vertical gap)

  UNTIL OPENING NIGHT               Mono 14px, Bone/70, tracked 0.3em
  MARCH 19, 2027                    Anton 2rem, Bone

  (48px vertical gap)

  [ GET TICKETS VIA SEATMAXX -> ]   Blood slab, Anton 20px, 24px/40px padding

  (16px vertical gap)

  (optional trust line - only if facts confirmed)
  TICKETS START AT $XX . ALL AGES WELCOME . FREE PARKING
                                    Mono 11px, Bone/60, tracked 0.2em
```

Trust-line facts (pricing, parking, age policy) stay empty until user confirms them. Shipping with no claim beats shipping a wrong one.

The Ink background makes the Blood numerals unmissable. Current countdown is Blood on cream, which underweights them.

## Remaining blocks

Short treatments, same vocabulary.

### At-a-glance (Sand, 3-up strip)
Columns: `PRCA SANCTIONED` / `3 NIGHTS` / `LAKE HAVASU, AZ`. Each column: Mono eyebrow (WHAT, WHEN, WHERE) + Anton value. Columns separated by 4px Ink slabs, not hairlines. Credibility signal first.

### About (Bone, two-column)
Keep existing text content. Left: Mono eyebrow `ABOUT THE STAMPEDE`, Anton heading, Inter body. Right: a single portrait-orientation photo with a Blood caption strip at the bottom.

### Schedule (Bone, stacked day-slabs)
Three horizontal bands, one per night. Each band:
- Left column (fixed 160px): `FRI` / `SAT` / `SUN` in Anton 6rem, Blood.
- Right column: `GATES 5:00 PM` on top, `RODEO 7:00 PM` on bottom, Anton 2rem, Ink. Sunday is `GATES 1:00 PM / RODEO 3:00 PM`.
- Optional: one Mono line below with event extras, only if real (`PINK NIGHT`, `TOUGH ENOUGH TO WEAR PINK`, etc. - nothing invented, per existing feedback memory).
- 8px Ink rule between bands.

### Gallery (Ink, mosaic)
Offset mosaic grid: mix of 1-col and 2-col tiles at varying heights, no uniform cards. Images sit on black. Below the mosaic: one Anton 3rem line `SEE IT LIVE - MARCH 19-21` + Blood `GET TICKETS` button. Converts emotional pull into action.

### Sponsors (Sand, tiered logo wall)
Tier headers (`PRESENTING`, `GOLD`, `SILVER`) in Anton uppercase with an 8px Blood underline rule. Logo grid sized by tier: Presenting = 2 logos at large size, Gold = grid of 5-6 at mid size, Silver = dense grid at small size. Visible hierarchy reinforces legitimacy.

### Vendor + RV (Bone, 50/50 split)
Hard 8px Ink vertical rule down the middle. Each side: Mono eyebrow + Anton heading + one-line Inter pitch + Blood ghost button (`APPLY NOW ->` / `BOOK NOW ->`). Each side has a small photo above.

### Social (Ink, 3-up post grid)
Mono eyebrow `@LAKEHAVASUSTAMPEDE`. Three posts, no cards, no shadows. Image + date in Mono + caption in Inter. Below: `FOLLOW THE CHASE ->` CTA to Instagram and Facebook.

### FAQ (Sand, flat list)
All questions visible, no accordion. Each Q in Anton 1.5rem uppercase, Ink. Each A in Inter 16px, Ink/80. 4px Ink divider between items.

### Contact (Bone, two-column)
Left: Mono eyebrow `GET IN TOUCH`, Anton heading `QUESTIONS?`, email and phone rendered as Anton 2rem display type. Right: last conversion push - Blood slab `BUY TICKETS` and Ink ghost `VIEW SCHEDULE`.

## Content sourcing: images

Current gallery has only four images. Expand by pulling real photos from `havasustampede.com` (the Wix site) and from the existing files already in `docs/Havasu/`.

**Image sourcing plan:**
1. Use existing files in `docs/Havasu/` that are clearly owned by the rodeo: `5b2504_*.avif`, `Honeycutt_Horses_DSC_5385_Edited_Logos.avif`, `Honeycutt_Logo.avif`, plus the files in git status (`Ian McGivney_2022_Havasu Stampede (9 of 12).avif`, `scott flag payson 2008 (2).avif`, etc.).
2. Pull additional action shots from the live `havasustampede.com` site via the Wix static CDN (requires rendering the live site first; the server-rendered HTML we fetched did not include image URLs beyond the favicon).
3. Convert to `.avif`, sort into `public/images/gallery/`, update `src/lib/mock/gallery.ts`.

**Open rights question (must be resolved before shipping):**
- `Ian McGivney_2022_Havasu Stampede (9 of 12).avif` is credited to a named photographer. Confirm whether the rodeo has licensed the image, must credit the photographer in the gallery, or should not use it.
- Same question for the Scott Flag Payson photos and any shot pulled from the live site.

Resolution options: (a) rodeo owns all, use freely; (b) credit photographers via alt text + a small Mono credit line under each image; (c) skip photographer-credited shots and use rodeo-owned ones only.

## Content sourcing: sponsors

Current `src/lib/mock/sponsors.ts` has 23 sponsors across Title / Gold / Silver tiers. Cross-check against the live site's current sponsor list and adjust if any are missing, dropped, or re-tiered. Rename "Title" to "Presenting" to match the new tier header copy in Sponsors block.

## Fix: ticket URL

Two places point to the wrong URL today:
- `src/lib/data.ts` line 66: `rodeoticket.com` -> `https://seatmaxx.com/e/lake-havasu-stampede/lake-havasu-stampede-2027-xpz7`
- `src/lib/nav.ts` line 15: same change

Also add a small "Tickets via SeatMaxx" trust line (Mono 11px) near the primary CTA in the fused Countdown + Tickets block. Text only, no SeatMaxx logo lockup (keeps the no-AI-aesthetic rule).

## Out of scope for this spec

- Sanity CMS integration (Phase 2).
- Any CMS-authored content changes beyond swapping the ticket URL.
- Routing changes, new pages, or schema changes.
- Social integration changes (keep existing `fetchSocialPosts` behavior).
- SEO changes beyond whatever naturally follows from the content order.

## Success criteria

1. On a first page load, a user sees the date and a "Get Tickets" button without scrolling.
2. The home page scrolls through at least 4 distinctly-colored section backgrounds (Bone / Sand / Ink alternation), with no two adjacent sections sharing a background.
3. Typography uses three visually-distinct roles (compressed display, body sans, tracked mono) across every section.
4. The accent color (Blood) appears only on CTAs, key numerals, display headlines, and hard color blocks - never as a tint or soft wash.
5. Both ticket URLs in the codebase point to the SeatMaxx event page.
6. No broken content: all existing sections still render with real data; no mock copy loss.
