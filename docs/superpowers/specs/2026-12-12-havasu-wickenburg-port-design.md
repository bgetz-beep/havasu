# Lake Havasu Stampede: Wickenburg-pattern port

Date: 2026-12-12
Branch: `feat/dev` (rename of `feature/sharper-redesign`)

## Goal

Rebuild the Lake Havasu Stampede marketing site as a near-clone of the Wickenburg / Legends of the West Rodeo site, with the Havasu logo's palette and typography. The current site is being discarded; Sanity is being removed; content moves to typed TS files.

## Non-goals

- Legends / past champions page (skipped).
- Countdown and SocialWall on home (removed; can return later with real data).
- Keeping any current Havasu route that Wickenburg does not have.
- CMS. Sanity is deleted. If an editorial need appears later, re-evaluate.

## Identity

### Palette (keyed off the LHS logo)

| Token | Value | Use |
|---|---|---|
| `--ink` | `#0E0E0E` | body text, silhouettes, rule lines |
| `--rodeo-red` | `#B12A24` | primary action, eyebrows, link hover |
| `--havasu-blue` | `#1E5A8A` | secondary accent, section tone variant |
| `--cream` | `#F5EEDF` | page background, section light tone |
| `--sand` | warm gray derived from cream | dividers, card surfaces |

Exact hex values TBD at implementation time when the logo is color-picked precisely; above are the design intent anchors.

### Type

- Display: `Alfa Slab One` via `next/font/google` for H1 and PageHeader (mirrors STAMPEDE lettering).
- Serif body: `Playfair Display` for section headings and pull quotes; `Source Serif 4` for long body.
- Sans eyebrow: `Oswald` condensed uppercase for small labels (PRCA RODEO treatment).

## Component library

Lifted from Wickenburg wholesale, repainted with the new tokens.

### Primitives (`src/components/primitives/`)
- `Container`, `Section` (`tone` prop: `cream` default, `ink`, `red`, `blue`)
- `PageHeader`, `Reveal` (stagger entrance), `ExternalLink`, `SectionDivider`

### Layout (`src/components/layout/`)
- `Header` (logo left, uppercase links, Tickets CTA right)
- `MobileMenu` (full-screen sheet)
- `Footer`
- `StickyTicketBar` (mobile)

### Home sections (`src/components/home/`)
Order on `/`:
1. `Hero` - full-bleed photo, animated wave display text, 2 CTAs
2. `AtAGlance` - dates, location, PRCA badge, add-to-calendar
3. `SchedulePreview` - three performance cards, each with its own SeatMaxx ticket link
4. `AboutSection` - editorial two-column
5. `Gallery` - Framer Motion carousel, 6 photos
6. `SponsorsWall` - logo grid
7. `VendorRvSection` - two-up CTAs into `/event-info#vendors` and `#rv`
8. `FaqTeaser` - 3-5 accordion items + CTA to `/faqs`
9. `ContactSection` - Formspree form

Dropped from current home: `Countdown`, `SocialWall`.

## Routes

`src/app/` after the port:
- `/`
- `/schedule`
- `/event-info` (absorbs parking, gates, rules, vendors, RV camping)
- `/about`
- `/contact` (includes SeatMaxx order-lookup iframe for "Find your tickets")
- `/faqs`
- `/news` + `/news/[slug]`
- `/press-kit`
- `robots.ts`, `sitemap.ts`, `opengraph-image.tsx`, `llms.txt`

Deleted: `/rv`, `/vendor`, `/sponsors`, `/studio`, `/faq`, `/sanity/`, `sanity.config.ts`.

## Content layer

Sanity is removed. Content lives in `src/content/*.ts`:

- `site.ts` - name, dates, PRCA status, location, socials, phone, email
- `home.ts` - hero copy, section intro copy
- `schedule.ts` - three days, 2027 ground truth (Fri 3/19 7pm, Sat 3/20 7pm, Sun 3/21 3pm, gates two hours before, no mutton busting)
- `faqs.ts`
- `gallery.ts` - 6 photos + credits from the recent gallery commit
- `sponsors.ts` - logo, tier, url
- `news.ts` - posts array (empty to start; dynamic route still ships)
- `pressKit.ts`

`src/lib/data.ts` becomes thin re-exports from `src/content/*`. `src/lib/jsonld.ts` and `src/lib/seo.ts` carry over unchanged - they already consume plain objects.

## Shared config

`src/lib/config.ts`:

```ts
export const SITE_URL = 'https://www.havasustampede.com/';
export const TICKETS_URL = 'https://seatmaxx.com/e/lake-havasu-stampede/lake-havasu-stampede-2027-xpz7';
export const PERFORMANCES = {
  friday: `${TICKETS_URL}?performanceId=5636708a-a2a7-4356-81c7-f75de9a6d04c`,
  saturday: `${TICKETS_URL}?performanceId=b9bc44db-bcad-4c62-aeef-ec9434b5c45b`,
  sunday: `${TICKETS_URL}?performanceId=a97b426f-7283-46ec-a7c8-ba216c9f0329`,
};
export const ORDER_LOOKUP_EMBED = 'https://seatmaxx.com/embed/lake-havasu-stampede/order-lookup';
export const FORMSPREE_ID = ''; // to be filled before contact form ships
```

## SeatMaxx integration

- Home `SchedulePreview`: three cards, each `Get tickets` button links to the matching `PERFORMANCES.*` URL.
- `/contact`: embeds the order-lookup iframe:
  ```html
  <iframe src="https://seatmaxx.com/embed/lake-havasu-stampede/order-lookup"
    title="Find your tickets" width="100%" height="520"
    style="border:0; max-width:560px; display:block; margin:0 auto;"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  ```
- Primary "Tickets" CTA in `Header` and `StickyTicketBar`: `TICKETS_URL`.

## SEO

- `src/lib/seo.ts` buildMetadata helper ported from Wickenburg, canonical set to `havasustampede.com`.
- JSON-LD bundle:
  - Three `Event` entries (one per performance), each with correct `offers.url`.
  - `Organization` with logo, sameAs socials.
  - `Place` for arena address.
  - `WebSite` with SearchAction.
  - `FAQPage` from first 5 FAQs.
- `opengraph-image.tsx` regenerated with new palette and display font.
- `llms.txt` route stays; copy updated.
- `sitemap.ts` lists the new route set.
- Favicon regenerated from the LHS logo.

## Hero copy (locked)

- Eyebrow: `LAKE HAVASU STAMPEDE` (Oswald, rodeo red)
- Display: `March 19 · 20 · 21` (Alfa Slab, cream over dark overlay)
- Sub: `2027 · PRCA Rodeo · Lake Havasu City` (serif)
- Buttons: `Get Tickets` (red filled, → `TICKETS_URL`) · `See Schedule` (ghost outline, → `/schedule`)

## Dependency changes

Add:
- `framer-motion`
- Google fonts via `next/font/google`: Alfa Slab One, Playfair Display, Source Serif 4, Oswald

Remove:
- `styled-components` (unused)
- `sanity`, `@sanity/image-url`, `@sanity/vision`, `next-sanity`
- `sanity.config.ts`, `/sanity/`, `/src/app/studio/`

## Execution

Single branch: rename `feature/sharper-redesign` → `feat/dev` and build on it. No fresh branch.

## Out of scope / deferred

- `/legends` route.
- Countdown and SocialWall home sections.
- Real social post ingestion (Phase 3 territory).
- CMS reintroduction.
- Filling the `news.ts` content (dynamic route ships empty).
