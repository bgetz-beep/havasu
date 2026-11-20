# Sharper Sales-Focused Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the Lake Havasu Stampede home page per the approved design spec: new logo-matched palette (Ink / Bone / Sand / Blood), three-role type stack (Anton / Inter / JetBrains Mono), a new sticky ticket bar, a CTA-driven hero, a fused Countdown + Tickets block, and restyled remaining sections. Fix the incorrect ticket URL (points to `rodeoticket.com`; should point to SeatMaxx).

**Architecture:** Tailwind CSS v4 with CSS custom properties defined in `@theme` in `src/app/globals.css`. Fonts loaded via `next/font/google` in `src/app/layout.tsx`. The migration is done in a backward-compatible way: task 1 adds the new palette tokens AND remaps the old color names to new values so the entire site picks up the new look before any component code changes. Later tasks restyle components to use the final token names directly. Final task removes the deprecated alias tokens.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind CSS v4, TypeScript, Vitest + @testing-library/react.

## Global Constraints

Copied verbatim from spec `docs/superpowers/specs/2026-11-20-sharper-sales-focused-redesign-design.md`:

- **No icons, no gradients, no shadcn-template SaaS look.** Editorial / photography-first where it serves the sell.
- **No em dashes or en dashes in copy.** Plain hyphens only.
- **Palette hex values are fixed:** Ink `#0A0A0A`, Bone `#FFFFFF`, Sand `#F2E8D5`, Blood `#8B1A1A`. No other colors may be introduced.
- **Three-font stack:** Anton (display, single weight), Inter (body, 400 and 500), JetBrains Mono (metadata, 500).
- **Blood is used only on CTAs, key numerals, display headlines when a section calls for it, and hard color-block slabs.** Never as a soft tint, wash, or transparent background.
- **Ticket URL everywhere is `https://seatmaxx.com/e/lake-havasu-stampede/lake-havasu-stampede-2027-xpz7`.** No other URL may ship.
- **Section background rhythm:** No two adjacent home-page sections share a background.
- **No fabricated content.** Do not invent event names, prices, times, or facts. If a spec block has a placeholder that depends on user-confirmed facts, leave it empty rather than filling with invented copy.
- **All commits use plain hyphens in messages.** No em dashes.

## File structure

**Create:**
- `src/components/layout/StickyTicketBar.tsx` - the new global sticky conversion bar
- `src/components/primitives/__tests__/StickyTicketBar.test.tsx`
- `src/components/home/__tests__/Hero.test.tsx`
- `src/components/home/__tests__/CountdownTickets.test.tsx`

**Modify:**
- `src/app/globals.css` - palette tokens, font variables
- `src/app/layout.tsx` - swap fonts, mount sticky bar
- `src/lib/data.ts` - `DEFAULT_LINKS.ticketsUrl` (line 66)
- `src/lib/nav.ts` - Tickets href (line 15)
- `src/components/layout/Header.tsx` - demote CTA (sticky bar owns it)
- `src/components/layout/MobileMenu.tsx` - palette swap
- `src/components/home/Hero.tsx` - full redesign
- `src/components/home/Countdown.tsx` - absorb TicketsBlock, Ink background, Blood numerals, embedded CTA
- `src/components/home/AtAGlance.tsx` - Sand background, mono + Anton strip
- `src/components/home/AboutSection.tsx` - Bone background, two-column with photo
- `src/components/home/SchedulePreview.tsx` - stacked day-slabs, Blood day markers
- `src/components/home/Gallery.tsx` - Ink mosaic, CTA at bottom
- `src/components/home/SponsorsWall.tsx` - tiered wall with Blood underlines, rename Title tier to Presenting
- `src/components/home/VendorRvSection.tsx` - 50/50 split
- `src/components/home/SocialWall.tsx` - Ink background, 3-up grid
- `src/components/home/FaqTeaser.tsx` - Sand background, flat list (no accordion)
- `src/components/home/ContactSection.tsx` - two-column, Anton phone/email
- `src/app/page.tsx` - remove TicketsBlock import and render, reorder (Gallery before Sponsors)
- `src/lib/mock/sponsors.ts` - rename `"Title"` tier to `"Presenting"`

**Delete:**
- `src/components/home/TicketsBlock.tsx` - absorbed into Countdown

## Testing strategy

- **Logic changes** (ticket URL, countdown math) use vitest unit tests.
- **Component shape** (does the CTA exist, does the ticket URL appear in rendered output, does the section render without crashing) uses `@testing-library/react` smoke tests. Follow the pattern in `src/components/primitives/__tests__/ExternalLink.test.tsx`.
- **Visual aesthetics** (does it actually look sharper, does the color rhythm feel right) require a manual dev-server check at the end of each task. Each task calls this out explicitly in a "Manual verification" step.
- Do NOT write visual regression / snapshot tests for restyle work; they produce false positives on every tweak and add no signal.

Run tests: `npm test` (vitest runs all).
Run dev server: `npm run dev` (serves at http://localhost:3000).

---

### Task 1: Palette and typography foundation

Install the new fonts, add the new palette tokens, and remap the old color names (terracotta, charcoal, cream, turquoise, ochre) to the new palette so the whole site picks up the new look immediately without any per-component edits. This produces an instant visual payoff and keeps the build green across all subsequent component edits.

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Consumes: nothing (first task)
- Produces: Tailwind utility classes `bg-ink`, `bg-bone`, `bg-sand`, `bg-blood`, `text-ink`, `text-bone`, `text-sand`, `text-blood`, `border-ink`, `border-blood`. Font utilities `font-display` (Anton), `font-body` (Inter), `font-mono` (JetBrains Mono). Legacy utilities `bg-terracotta`, `bg-charcoal`, `bg-cream`, `bg-turquoise`, `bg-ochre` continue to work and resolve to the new palette (removed in Task 12).

- [ ] **Step 1: Swap Google font imports in `src/app/layout.tsx`**

Replace lines 2, 11-21 of `src/app/layout.tsx`:

```typescript
// Before (line 2):
import { Big_Shoulders, Space_Grotesk } from "next/font/google";

// After (line 2):
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
```

Replace the font declarations block (lines 11-21):

```typescript
const displayFont = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display-google",
});

const bodyFont = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body-google",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-mono-google",
});
```

Add `monoFont.variable` to the `<html>` className on line 51:

```tsx
<html
  lang="en"
  className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} h-full antialiased`}
>
```

- [ ] **Step 2: Rewrite `src/app/globals.css` with new palette and font tokens**

Full replacement content:

```css
@import "tailwindcss";

@theme {
  /* New canonical palette */
  --color-ink: #0A0A0A;
  --color-bone: #FFFFFF;
  --color-sand: #F2E8D5;
  --color-blood: #8B1A1A;

  /* Legacy aliases - remapped to new palette so existing utilities keep working.
     Removed in Task 12 once all components are migrated. */
  --color-terracotta: #8B1A1A; /* was #D4421A - now Blood */
  --color-charcoal:   #0A0A0A; /* was #1A1A1A - now Ink */
  --color-cream:      #FFFFFF; /* was already white */
  --color-turquoise:  #0A0A0A; /* was #0F6E6E - now Ink */
  --color-ochre:      #8B1A1A; /* was #C98B2A - now Blood */

  --font-display: var(--font-display-google), "Impact", "Oswald", "Bebas Neue", sans-serif;
  --font-body: var(--font-body-google), system-ui, -apple-system, sans-serif;
  --font-mono: var(--font-mono-google), ui-monospace, Menlo, Consolas, monospace;
}

@layer base {
  html, body {
    background: var(--color-bone);
    color: var(--color-ink);
    font-family: var(--font-body);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  h1, h2, h3, h4 {
    font-family: var(--font-display);
    line-height: 1.05;
    text-transform: uppercase;
  }

  h1, h2 {
    letter-spacing: 0.01em;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: 96px; /* 48 sticky bar + 48 header slack */
  }

  :focus-visible {
    outline: 2px solid var(--color-ink);
    outline-offset: 3px;
  }

  ::selection {
    background: var(--color-blood);
    color: var(--color-bone);
  }
}
```

- [ ] **Step 3: Run build to confirm nothing broke**

Run: `npm run build`
Expected: build succeeds. Warnings about unused imports are fine; errors are not.

- [ ] **Step 4: Manual verification**

Run: `npm run dev`
Open http://localhost:3000. Confirm visually:
- Entire page now uses Anton for all display type (previously Big Shoulders)
- Body text is Inter (slightly different shape from Space Grotesk)
- All terracotta elements are now the deeper wine Blood
- All turquoise elements (schedule day card) are now Ink (black)
- All ochre elements are now Blood
- No layout breaks, no console errors

- [ ] **Step 5: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx
git commit -m "feat(theme): swap palette to logo-matched Ink/Bone/Sand/Blood, Anton+Inter+JetBrains Mono fonts

Add new canonical palette tokens and remap legacy color names
(terracotta, charcoal, cream, turquoise, ochre) to new values so
existing components continue to render until migrated individually."
```

---

### Task 2: Fix ticket URL to SeatMaxx

Three places in the codebase reference `rodeoticket.com`. All must point to the SeatMaxx event page.

**Files:**
- Modify: `src/lib/data.ts` line 66
- Modify: `src/lib/nav.ts` line 15
- Modify: `src/components/home/TicketsBlock.tsx` line 12 (still exists until Task 5; patch now, delete later)
- Create: `src/lib/__tests__/ticketsUrl.test.ts`

**Interfaces:**
- Consumes: Task 1 foundation (no new palette tokens needed)
- Produces: all `ticketsUrl` references across the codebase resolve to `https://seatmaxx.com/e/lake-havasu-stampede/lake-havasu-stampede-2027-xpz7`

- [ ] **Step 1: Write failing test**

Create `src/lib/__tests__/ticketsUrl.test.ts`:

```typescript
import { describe, it, expect } from "vitest";
import { getSiteData } from "../data";
import { NAV_ITEMS } from "../nav";

const SEATMAXX_URL = "https://seatmaxx.com/e/lake-havasu-stampede/lake-havasu-stampede-2027-xpz7";

describe("tickets URL", () => {
  it("getSiteData returns SeatMaxx URL by default", async () => {
    const data = await getSiteData();
    expect(data.links.ticketsUrl).toBe(SEATMAXX_URL);
  });

  it("NAV_ITEMS Tickets entry points to SeatMaxx", () => {
    const tickets = NAV_ITEMS.find((n) => n.label === "Tickets");
    expect(tickets).toBeDefined();
    expect(tickets?.href).toBe(SEATMAXX_URL);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- ticketsUrl`
Expected: FAIL. Both assertions should fail; the current URLs are `https://www.rodeoticket.com/`.

- [ ] **Step 3: Patch three source files**

In `src/lib/data.ts`, change line 66:
```typescript
// Before:
ticketsUrl: "https://www.rodeoticket.com/",

// After:
ticketsUrl: "https://seatmaxx.com/e/lake-havasu-stampede/lake-havasu-stampede-2027-xpz7",
```

In `src/lib/nav.ts`, change line 15:
```typescript
// Before:
{ label: "Tickets", href: "https://www.rodeoticket.com/", external: true },

// After:
{ label: "Tickets", href: "https://seatmaxx.com/e/lake-havasu-stampede/lake-havasu-stampede-2027-xpz7", external: true },
```

In `src/components/home/TicketsBlock.tsx`, change line 12 (patching now even though this file is deleted in Task 5 so interim builds don't ship a wrong claim):
```typescript
// Before:
Advance tickets are $5 less than at the gate. Multiple-night passes
available. All sales handled by rodeoticket.com.

// After:
Advance tickets are $5 less than at the gate. Multiple-night passes
available. Tickets via SeatMaxx.
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- ticketsUrl`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/data.ts src/lib/nav.ts src/components/home/TicketsBlock.tsx src/lib/__tests__/ticketsUrl.test.ts
git commit -m "fix(tickets): point all ticket URLs to SeatMaxx event page

Three places referenced rodeoticket.com (data.ts, nav.ts, TicketsBlock copy).
All now resolve to the official SeatMaxx 2027 event URL. Covered by a test
so a future regression trips the suite."
```

---

### Task 3: Sticky ticket bar (new global component)

Create a 48px bar glued to the top of the viewport with the date on the left and a Blood-slab GET TICKETS button on the right. Mount it in root layout above the existing Header. Simplify the Header (it loses its Tickets CTA, which the sticky bar now owns).

**Files:**
- Create: `src/components/layout/StickyTicketBar.tsx`
- Create: `src/components/layout/__tests__/StickyTicketBar.test.tsx`
- Modify: `src/app/layout.tsx` - mount the bar
- Modify: `src/components/layout/Header.tsx` - remove its Tickets CTA, drop `sticky top-0`

**Interfaces:**
- Consumes: `getSiteData()` from `@/lib/data` - needs `data.links.ticketsUrl` and `data.event.dateDisplay`
- Produces: a React server component `StickyTicketBar` with no props. Caller mounts it above `<Header />` in root layout.

- [ ] **Step 1: Write failing test**

Create `src/components/layout/__tests__/StickyTicketBar.test.tsx`:

```typescript
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { StickyTicketBar } from "../StickyTicketBar";

describe("StickyTicketBar", () => {
  it("renders the event date", async () => {
    const bar = await StickyTicketBar();
    render(bar);
    expect(screen.getByText(/march 19/i)).toBeInTheDocument();
  });

  it("renders a GET TICKETS link pointing to SeatMaxx", async () => {
    const bar = await StickyTicketBar();
    render(bar);
    const link = screen.getByRole("link", { name: /get tickets/i });
    expect(link).toHaveAttribute(
      "href",
      "https://seatmaxx.com/e/lake-havasu-stampede/lake-havasu-stampede-2027-xpz7"
    );
    expect(link).toHaveAttribute("target", "_blank");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- StickyTicketBar`
Expected: FAIL with "Cannot find module '../StickyTicketBar'".

- [ ] **Step 3: Create the component**

Create `src/components/layout/StickyTicketBar.tsx`:

```typescript
import Link from "next/link";
import { getSiteData } from "@/lib/data";

export async function StickyTicketBar() {
  const { event, links } = await getSiteData();
  return (
    <div className="sticky top-0 z-50 bg-bone border-b border-ink">
      <div className="flex items-center justify-between h-12 px-4 lg:px-8">
        <Link
          href="/"
          className="font-display text-sm lg:text-base uppercase tracking-wide text-ink"
        >
          <span className="hidden sm:inline">Lake Havasu Stampede </span>
          <span className="sm:hidden">LHS </span>
          <span className="text-blood">{event.dateDisplay}</span>
        </Link>
        <a
          href={links.ticketsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blood text-bone font-display text-sm lg:text-base uppercase px-4 py-2 hover:bg-ink transition-colors"
        >
          Get Tickets <span aria-hidden="true">-&gt;</span>
        </a>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Mount it in root layout**

In `src/app/layout.tsx`, replace the body content block (lines 53-59):

```tsx
<body className="min-h-full flex flex-col">
  <JsonLd data={organizationLd(data.contact)} />
  <JsonLd data={websiteLd()} />
  <StickyTicketBar />
  <Header />
  <main className="flex-1">{children}</main>
  <Footer />
</body>
```

Add the import after the existing Header import:

```typescript
import { StickyTicketBar } from "@/components/layout/StickyTicketBar";
```

- [ ] **Step 5: Simplify the Header so it no longer duplicates the CTA**

In `src/components/layout/Header.tsx`, replace the full file contents:

```typescript
import Link from "next/link";
import { NAV_ITEMS } from "@/lib/nav";
import { MobileMenu } from "./MobileMenu";
import { getSiteData } from "@/lib/data";

export async function Header() {
  const { links } = await getSiteData();
  const internalNav = NAV_ITEMS.filter((item) => !item.external);
  return (
    <header className="bg-bone border-b border-ink">
      <div className="flex items-center justify-between px-4 lg:px-8 py-3">
        <Link href="/" className="font-display text-xl uppercase tracking-wide">
          Havasu Stampede
        </Link>
        <nav className="hidden lg:flex items-center gap-6">
          {internalNav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="font-mono text-xs uppercase tracking-widest hover:underline underline-offset-4"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="lg:hidden">
          <MobileMenu ticketsUrl={links.ticketsUrl} />
        </div>
      </div>
    </header>
  );
}
```

Changes: removed `sticky top-0 z-40` (the StickyTicketBar now carries that role), removed the desktop Tickets ExternalLink, removed the mobile mini-Tickets button (sticky bar has it), swapped nav link type to mono.

- [ ] **Step 6: Run full test suite**

Run: `npm test`
Expected: all tests pass, including the new StickyTicketBar tests.

- [ ] **Step 7: Manual verification**

Run: `npm run dev`
Confirm:
- Bar is visible at the top of every page (home, /schedule, /about, etc.)
- GET TICKETS button opens SeatMaxx in a new tab
- Bar stays visible when scrolling down the home page
- Header no longer has a Tickets button (the sticky bar carries it)
- No duplicate CTA visible when at top of page
- Mobile: bar fits in narrow viewport, button visible without overlap

- [ ] **Step 8: Commit**

```bash
git add src/components/layout/StickyTicketBar.tsx src/components/layout/__tests__/StickyTicketBar.test.tsx src/app/layout.tsx src/components/layout/Header.tsx
git commit -m "feat(layout): add sticky ticket bar, simplify Header

New global sticky bar shows the event date and a GET TICKETS button
on every page scroll position. Header loses its own Tickets CTA
since the sticky bar owns it (avoids duplicate CTAs above the fold)."
```

---

### Task 4: Hero redesign

Replace the Hero component with the new design: eyebrow, large headline, display date in Blood, venue line in mono, and a Blood CTA + Bone ghost link.

**Files:**
- Modify: `src/components/home/Hero.tsx`
- Create: `src/components/home/__tests__/Hero.test.tsx`

**Interfaces:**
- Consumes: `NormalizedEvent`, `NormalizedHero` from `@/lib/data`; `event.dateDisplay`, `event.venue.name`, `hero.src`, `hero.alt`, `hero.headline`
- Produces: `<Hero event={...} hero={...} />` with Blood CTA linking to `#tickets` (anchor within same page to the fused Countdown + Tickets block), secondary Bone ghost link to `#schedule`

- [ ] **Step 1: Write failing test**

Create `src/components/home/__tests__/Hero.test.tsx`:

```typescript
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "../Hero";
import type { NormalizedEvent, NormalizedHero } from "@/lib/data";

const event: NormalizedEvent = {
  dateDisplay: "March 19-21, 2027",
  startDate: "2027-03-19",
  endDate: "2027-03-21",
  venue: {
    name: "Lake Havasu Rough Riders Arena",
    address: "",
    directionsUrl: "",
  },
  prcaSanctioned: true,
};

const hero: NormalizedHero = {
  src: "/images/hero.avif",
  alt: "Rider at the Lake Havasu Stampede",
  headline: "LAKE HAVASU\nSTAMPEDE",
};

describe("Hero", () => {
  it("renders the headline, date, and venue", () => {
    render(<Hero event={event} hero={hero} />);
    expect(screen.getByText(/lake havasu/i)).toBeInTheDocument();
    expect(screen.getByText(/march 19/i)).toBeInTheDocument();
    expect(screen.getByText(/rough riders arena/i)).toBeInTheDocument();
  });

  it("renders a primary Get Tickets CTA", () => {
    render(<Hero event={event} hero={hero} />);
    expect(screen.getByRole("link", { name: /get tickets/i })).toBeInTheDocument();
  });

  it("renders a secondary See Schedule link", () => {
    render(<Hero event={event} hero={hero} />);
    expect(screen.getByRole("link", { name: /see the schedule/i })).toBeInTheDocument();
  });

  it("renders the PRCA sanctioned eyebrow", () => {
    render(<Hero event={event} hero={hero} />);
    expect(screen.getByText(/prca sanctioned rodeo/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- Hero`
Expected: FAIL. Current Hero renders headline but no CTA, no eyebrow, no venue, no "See the schedule" link.

- [ ] **Step 3: Rewrite the Hero component**

Replace full contents of `src/components/home/Hero.tsx`:

```typescript
import Image from "next/image";
import type { NormalizedEvent, NormalizedHero } from "@/lib/data";

export function Hero({ event, hero }: { event: NormalizedEvent; hero: NormalizedHero }) {
  const venueName = event.venue.name || "Lake Havasu Rough Riders Arena";
  return (
    <section className="relative h-[85vh] min-h-[600px] overflow-hidden bg-ink">
      <Image
        src={hero.src}
        alt={hero.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-ink/35" aria-hidden="true" />
      <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-16">
        <p className="font-mono text-[11px] lg:text-xs tracking-[0.3em] text-bone uppercase mb-3">
          PRCA Sanctioned Rodeo
        </p>
        <h1 className="font-display text-bone uppercase leading-[0.85] whitespace-pre-line text-[clamp(4rem,10vw,10rem)]">
          {hero.headline}
        </h1>
        <p className="font-display text-blood uppercase mt-6 text-[clamp(1.5rem,3vw,3rem)] leading-none">
          {event.dateDisplay}
        </p>
        <p className="font-mono text-[11px] lg:text-xs tracking-[0.2em] text-bone/80 uppercase mt-2">
          {venueName}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a
            href="#tickets"
            className="bg-blood text-bone font-display text-base lg:text-lg uppercase px-8 py-4 hover:bg-bone hover:text-ink transition-colors"
          >
            Get Tickets
          </a>
          <a
            href="#schedule"
            className="font-mono text-xs tracking-[0.2em] text-bone uppercase border-b-2 border-bone pb-1 hover:text-blood hover:border-blood transition-colors"
          >
            See the Schedule
          </a>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- Hero`
Expected: PASS all four assertions.

- [ ] **Step 5: Manual verification**

Run: `npm run dev`
Confirm:
- Hero photo covers full width, dark overlay softens it so text is legible
- Mono eyebrow "PRCA SANCTIONED RODEO" sits above the headline
- Headline is huge, tight line height
- Date is in Blood, treated as display type
- Venue line is mono, smaller
- GET TICKETS button is a hard Blood rectangle (no rounding, no shadow)
- "See the Schedule" is a Bone ghost link with underline
- Clicking GET TICKETS scrolls to #tickets anchor (section exists after Task 5; until then it scrolls to bottom harmlessly)
- Clicking "See the Schedule" scrolls to #schedule

- [ ] **Step 6: Commit**

```bash
git add src/components/home/Hero.tsx src/components/home/__tests__/Hero.test.tsx
git commit -m "feat(hero): CTA-driven hero with eyebrow, display date, venue, tickets slab

Headline is now subordinate to date + CTA. Eyebrow tags the event
(PRCA Sanctioned Rodeo). Venue appears as mono metadata. Two CTAs:
Blood tickets slab (primary) and Bone ghost 'See the Schedule'
(secondary). Hero was the biggest conversion leak; it had no CTA."
```

---

### Task 5: Fuse Countdown + Tickets into one Ink-backed block

Rewrite the Countdown component to absorb the TicketsBlock: Ink background, Blood numerals, embedded GET TICKETS CTA. Delete `TicketsBlock.tsx`. Update `page.tsx` to drop the TicketsBlock render and reorder so Gallery appears before Sponsors.

**Files:**
- Modify: `src/components/home/Countdown.tsx`
- Create: `src/components/home/__tests__/CountdownTickets.test.tsx`
- Delete: `src/components/home/TicketsBlock.tsx`
- Delete: any existing tests referencing TicketsBlock (none found at plan time)
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `targetIso: string` (unchanged), plus new prop `ticketsUrl: string`
- Produces: `<Countdown targetIso={...} ticketsUrl={...} />` renders section with `id="tickets"` so the Hero CTA (`href="#tickets"`) lands here. Also `<Gallery>` renders before `<SponsorsWall>` in `page.tsx`.

- [ ] **Step 1: Write failing test**

Create `src/components/home/__tests__/CountdownTickets.test.tsx`:

```typescript
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Countdown } from "../Countdown";

describe("Countdown + Tickets fused block", () => {
  it("renders four countdown labels", () => {
    render(<Countdown targetIso="2027-03-19T18:00:00-07:00" ticketsUrl="https://example.com" />);
    expect(screen.getByText(/days/i)).toBeInTheDocument();
    expect(screen.getByText(/hours/i)).toBeInTheDocument();
    expect(screen.getByText(/mins/i)).toBeInTheDocument();
    expect(screen.getByText(/secs/i)).toBeInTheDocument();
  });

  it("renders a GET TICKETS link", () => {
    render(<Countdown targetIso="2027-03-19T18:00:00-07:00" ticketsUrl="https://seatmaxx.example/x" />);
    const link = screen.getByRole("link", { name: /get tickets/i });
    expect(link).toHaveAttribute("href", "https://seatmaxx.example/x");
  });

  it("section has id tickets for Hero anchor", () => {
    const { container } = render(
      <Countdown targetIso="2027-03-19T18:00:00-07:00" ticketsUrl="https://example.com" />
    );
    expect(container.querySelector("section#tickets")).not.toBeNull();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- CountdownTickets`
Expected: FAIL. Current Countdown has no ticketsUrl prop and section has no id.

- [ ] **Step 3: Rewrite Countdown**

Replace full contents of `src/components/home/Countdown.tsx`:

```typescript
"use client";
import { useEffect, useState } from "react";
import { getTimeUntil } from "@/lib/countdown";

const ZERO = { days: 0, hours: 0, minutes: 0, seconds: 0 };

export function Countdown({
  targetIso,
  ticketsUrl,
}: {
  targetIso: string;
  ticketsUrl: string;
}) {
  const [time, setTime] = useState(ZERO);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const target = new Date(targetIso);
    setTime(getTimeUntil(target, new Date()));
    setMounted(true);
    const id = setInterval(() => setTime(getTimeUntil(target, new Date())), 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  const pad = (n: number) => n.toString().padStart(2, "0");
  const cells: Array<[string, string | number]> = [
    ["Days", time.days],
    ["Hours", pad(time.hours)],
    ["Mins", pad(time.minutes)],
    ["Secs", pad(time.seconds)],
  ];

  return (
    <section id="tickets" className="bg-ink text-bone py-24 px-6 scroll-mt-24">
      <div className="max-w-5xl mx-auto text-center">
        <div className="grid grid-cols-4 gap-4 md:gap-8">
          {cells.map(([label, value]) => (
            <div key={label}>
              <div className="font-display text-blood tabular-nums leading-[0.85] text-[clamp(3.5rem,14vw,14rem)]">
                {mounted ? value : "--"}
              </div>
              <div className="font-mono text-[11px] md:text-sm tracking-[0.2em] text-bone/70 uppercase mt-3">
                {label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <p className="font-mono text-[11px] md:text-sm tracking-[0.3em] text-bone/70 uppercase">
            Until Opening Night
          </p>
          <p className="font-display text-2xl md:text-3xl uppercase mt-2 text-bone">
            March 19, 2027
          </p>
        </div>

        <div className="mt-12">
          <a
            href={ticketsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blood text-bone font-display text-lg md:text-xl uppercase px-10 py-5 hover:bg-bone hover:text-ink transition-colors"
          >
            Get Tickets via SeatMaxx <span aria-hidden="true">-&gt;</span>
          </a>
          <p className="font-mono text-[10px] tracking-[0.2em] text-bone/50 uppercase mt-4">
            Tickets via SeatMaxx
          </p>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Delete TicketsBlock**

```bash
git rm src/components/home/TicketsBlock.tsx
```

- [ ] **Step 5: Update page.tsx - drop TicketsBlock, pass ticketsUrl to Countdown, reorder Gallery before Sponsors**

In `src/app/page.tsx`:

Remove the import of `TicketsBlock`:
```typescript
// Delete this line:
import { TicketsBlock } from "@/components/home/TicketsBlock";
```

Update the `<Countdown />` render to pass the tickets URL:
```typescript
// Before:
<Countdown targetIso={countdownTarget} />

// After:
<Countdown targetIso={countdownTarget} ticketsUrl={data.links.ticketsUrl} />
```

Remove the `<TicketsBlock ... />` render:
```typescript
// Delete this line:
<TicketsBlock ticketsUrl={data.links.ticketsUrl} />
```

Reorder so Gallery renders before Sponsors. Final render block in `page.tsx`:
```tsx
<Hero event={data.event} hero={data.hero} />
<Countdown targetIso={countdownTarget} ticketsUrl={data.links.ticketsUrl} />
<AtAGlance event={data.event} />
<AboutSection />
<SchedulePreview scheduleDays={data.schedule} />
<Gallery images={data.gallery} />
<SponsorsWall sponsors={data.sponsors} />
<VendorRvSection links={data.links} />
<SocialWall posts={socialPosts} contact={data.contact} />
<FaqTeaser faqs={data.faq} />
<ContactSection event={data.event} contact={data.contact} />
```

Note: `JsonLd` lines at the top of the return stay unchanged.

- [ ] **Step 6: Run tests**

Run: `npm test`
Expected: All tests pass including the new CountdownTickets suite and the still-passing existing countdown.test.ts.

- [ ] **Step 7: Manual verification**

Run: `npm run dev`
Confirm:
- Countdown section now has Ink (black) background, Blood numerals, Bone labels
- Below the numerals: mono eyebrow, display date, big Blood GET TICKETS button
- Clicking the Hero GET TICKETS button scrolls here (anchor `#tickets` works)
- No standalone TicketsBlock section anywhere on the page
- Gallery now appears before Sponsors in the scroll order
- Section backgrounds alternate visibly - no two adjacent sections share one

- [ ] **Step 8: Commit**

```bash
git add src/components/home/Countdown.tsx src/components/home/__tests__/CountdownTickets.test.tsx src/app/page.tsx
git rm src/components/home/TicketsBlock.tsx 2>/dev/null || true
git commit -m "feat(home): fuse Countdown + Tickets into Ink block, reorder Gallery before Sponsors

Combines two sections that competed for the same job (urgency + action)
into one assertive Ink-backed block with Blood numerals and an embedded
SeatMaxx CTA. Deletes TicketsBlock. Reorders page so emotional sell
(Gallery) lands before credibility payoff (Sponsors)."
```

---

### Task 6: Restyle text-forward sections (AtAGlance, About, FAQ, Contact)

Four content-light sections that share a treatment pattern: mono eyebrow + Anton heading + Inter body + alternating backgrounds. Grouped because they're small structurally-similar restyles.

**Files:**
- Modify: `src/components/home/AtAGlance.tsx` - Sand background, 3-up strip with 4px Ink column slabs
- Modify: `src/components/home/AboutSection.tsx` - Bone background, mono eyebrow in new tracking
- Modify: `src/components/home/FaqTeaser.tsx` - Sand background, flat list (no accordion), 4px Ink dividers
- Modify: `src/components/home/ContactSection.tsx` - Bone background, phone/email as Anton display type

**Interfaces:**
- Consumes: existing props (unchanged signatures)
- Produces: same components, new visual treatment

- [ ] **Step 1: Rewrite AtAGlance**

Replace `src/components/home/AtAGlance.tsx`:

```typescript
import type { NormalizedEvent } from "@/lib/data";

export function AtAGlance({ event }: { event: NormalizedEvent }) {
  const venue = event.venue.name
    ? event.venue.name.split(",")[0]
    : "Lake Havasu City, Arizona";
  return (
    <section className="bg-sand py-20 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-0">
        <div className="px-6 py-6 md:py-0 md:border-r-[4px] md:border-ink">
          <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">What</p>
          <p className="font-display text-3xl md:text-4xl mt-2 uppercase text-ink">
            PRCA Sanctioned
          </p>
        </div>
        <div className="px-6 py-6 md:py-0 border-t-[4px] md:border-t-0 border-ink md:border-r-[4px]">
          <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">When</p>
          <p className="font-display text-3xl md:text-4xl mt-2 uppercase text-ink">
            3 Nights
          </p>
        </div>
        <div className="px-6 py-6 md:py-0 border-t-[4px] md:border-t-0 border-ink">
          <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">Where</p>
          <p className="font-display text-3xl md:text-4xl mt-2 uppercase text-ink">{venue}</p>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Rewrite AboutSection**

Replace `src/components/home/AboutSection.tsx`:

```typescript
import Link from "next/link";

export function AboutSection() {
  return (
    <section id="about" className="bg-bone py-20 px-6 scroll-mt-24">
      <div className="max-w-3xl mx-auto">
        <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
          About the Stampede
        </p>
        <h2 className="font-display text-5xl md:text-7xl mt-3 mb-8 uppercase">
          Three nights of PRCA rodeo in the desert
        </h2>
        <div className="font-body text-lg leading-relaxed space-y-5 text-ink/90">
          <p>
            The Havasu Stampede is a PRCA-sanctioned professional rodeo held
            each spring in Lake Havasu City, Arizona. Launched by local rodeo
            volunteers, the Stampede draws top cowboys and cowgirls from across
            the western United States.
          </p>
          <p>
            Proceeds support youth rodeo programs and the Lake Havasu community.
          </p>
        </div>
        <Link
          href="/about"
          className="inline-block mt-8 font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-ink pb-1 hover:text-blood hover:border-blood transition-colors"
        >
          Read More
        </Link>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Rewrite FaqTeaser (remove accordion, flat list)**

Replace `src/components/home/FaqTeaser.tsx`:

```typescript
import Link from "next/link";
import type { NormalizedFaq } from "@/lib/data";

export function FaqTeaser({ faqs }: { faqs: NormalizedFaq[] }) {
  const items = faqs.slice(0, 5);
  if (items.length === 0) return null;
  return (
    <section id="faq" className="bg-sand py-20 px-6 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
          Common Questions
        </p>
        <h2 className="font-display text-5xl md:text-7xl mt-3 mb-10 uppercase">FAQ</h2>
        <div>
          {items.map((item, i) => (
            <div
              key={item.question}
              className={`py-6 ${i < items.length - 1 ? "border-b-[4px] border-ink" : ""}`}
            >
              <h3 className="font-display text-xl md:text-2xl uppercase text-ink">
                {item.question}
              </h3>
              <p className="font-body text-base mt-3 whitespace-pre-line text-ink/85">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Link
            href="/faq"
            className="font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-ink pb-1 hover:text-blood hover:border-blood transition-colors"
          >
            See All FAQs
          </Link>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Rewrite ContactSection**

Replace `src/components/home/ContactSection.tsx`:

```typescript
import type { NormalizedContact, NormalizedEvent } from "@/lib/data";
import { ExternalLink } from "@/components/primitives/ExternalLink";

export function ContactSection({
  event,
  contact,
}: {
  event: NormalizedEvent;
  contact: NormalizedContact;
}) {
  return (
    <section id="contact" className="bg-bone py-20 px-6 scroll-mt-24">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
            Get in Touch
          </p>
          <h2 className="font-display text-5xl md:text-7xl mt-3 mb-10 uppercase">
            Questions?
          </h2>
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase mb-2">
                Email
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="font-display text-2xl md:text-3xl uppercase text-ink hover:text-blood break-all"
              >
                {contact.email}
              </a>
            </div>
            {contact.phone && (
              <div>
                <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase mb-2">
                  Phone
                </p>
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="font-display text-2xl md:text-3xl uppercase text-ink hover:text-blood"
                >
                  {contact.phone}
                </a>
              </div>
            )}
            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase mb-2">
                Venue
              </p>
              <p className="font-display text-xl uppercase">{event.venue.name}</p>
              <p className="font-body text-sm text-ink/70 mt-1">{event.venue.address}</p>
            </div>
            <div className="flex gap-6">
              <ExternalLink
                href={contact.facebookUrl}
                className="font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-ink pb-1"
              >
                Facebook
              </ExternalLink>
              <ExternalLink
                href={contact.instagramUrl}
                className="font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-ink pb-1"
              >
                Instagram
              </ExternalLink>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-6">
          <a
            href="#tickets"
            className="bg-blood text-bone font-display text-xl md:text-2xl uppercase px-8 py-6 text-center hover:bg-ink transition-colors"
          >
            Buy Tickets
          </a>
          <a
            href="#schedule"
            className="border-2 border-ink text-ink font-display text-xl md:text-2xl uppercase px-8 py-6 text-center hover:bg-ink hover:text-bone transition-colors"
          >
            View Schedule
          </a>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 5: Run tests**

Run: `npm test`
Expected: all existing tests still pass (no new tests added in this task; these are visual restyles).

- [ ] **Step 6: Manual verification**

Run: `npm run dev`
Confirm on home page:
- AtAGlance: Sand background, three columns separated by 4px Ink slabs, mono eyebrows + Anton values
- About: Bone background, mono eyebrow above Anton heading, Inter body, mono "Read More" link with underline
- FAQ: Sand background, all questions visible (no accordion), 4px Ink dividers between items
- Contact: Bone background, two columns - left has contact info with phone/email as Anton display type, right has two large CTAs (Blood BUY TICKETS, Ink-bordered ghost VIEW SCHEDULE)
- Background rhythm: scrolling through the home page should now show visible alternation between Bone / Sand / Ink / Bone / Sand / Ink / Bone / Sand / Ink / Bone

- [ ] **Step 7: Commit**

```bash
git add src/components/home/AtAGlance.tsx src/components/home/AboutSection.tsx src/components/home/FaqTeaser.tsx src/components/home/ContactSection.tsx
git commit -m "feat(home): restyle text-forward sections with mono eyebrows and Anton displays

AtAGlance now uses 4px Ink column slabs on Sand, with credibility (PRCA)
first and venue last. About, FAQ, and Contact share the mono-eyebrow +
Anton-heading pattern. FAQ loses the accordion - scanning beats clicking.
Contact adds a final conversion push with two large CTAs on the right."
```

---

### Task 7: Restyle Schedule with stacked day-slabs

Three day-rows, each with a huge Blood day marker on the left and `GATES` + `RODEO` times on the right.

**Files:**
- Modify: `src/components/home/SchedulePreview.tsx`

**Interfaces:**
- Consumes: `scheduleDays: NormalizedScheduleDay[]` (unchanged). Each day has `dayLabel` ("Friday"), `date`, and `items` with `time` + `title`. The spec requires `GATES ... / RODEO ...` display. The existing mock data uses item titles "Gates Open" and "PRCA Rodeo Performance" - we pick the matching items by title substring rather than inventing data.
- Produces: `<SchedulePreview />` renders same section, new layout.

- [ ] **Step 1: Rewrite SchedulePreview**

Replace `src/components/home/SchedulePreview.tsx`:

```typescript
import Link from "next/link";
import type { NormalizedScheduleDay } from "@/lib/data";

function pickTime(items: NormalizedScheduleDay["items"], match: RegExp): string | null {
  const found = items.find((it) => match.test(it.title));
  return found?.time ?? null;
}

export function SchedulePreview({ scheduleDays }: { scheduleDays: NormalizedScheduleDay[] }) {
  const days = scheduleDays.slice(0, 3);
  return (
    <section id="schedule" className="bg-bone scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 pt-20 pb-6">
        <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
          Three Nights
        </p>
        <h2 className="font-display text-5xl md:text-7xl mt-3 uppercase">Schedule</h2>
      </div>
      <div className="max-w-6xl mx-auto px-6 lg:px-12 pb-20">
        {days.map((day, i) => {
          const gates = pickTime(day.items, /gates/i);
          const rodeo = pickTime(day.items, /rodeo|performance/i);
          const short = day.dayLabel.slice(0, 3);
          return (
            <div
              key={day.dayLabel}
              className={`grid grid-cols-[120px_1fr] md:grid-cols-[200px_1fr] gap-6 md:gap-12 items-center py-10 ${
                i < days.length - 1 ? "border-b-[8px] border-ink" : ""
              }`}
            >
              <div>
                <p className="font-display text-blood uppercase leading-none text-[clamp(3.5rem,8vw,6rem)]">
                  {short}
                </p>
                <p className="font-mono text-[11px] tracking-[0.2em] text-ink/60 uppercase mt-2">
                  {day.date}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10">
                {gates && (
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
                      Gates
                    </p>
                    <p className="font-display text-2xl md:text-4xl uppercase mt-1">{gates}</p>
                  </div>
                )}
                {rodeo && (
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
                      Rodeo
                    </p>
                    <p className="font-display text-2xl md:text-4xl uppercase mt-1">{rodeo}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="bg-ink text-bone text-center py-6">
        <Link
          href="/schedule"
          className="font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-bone pb-1"
        >
          See Full Schedule
        </Link>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Run tests**

Run: `npm test`
Expected: all existing tests still pass.

- [ ] **Step 3: Manual verification**

Run: `npm run dev`
Confirm on home page:
- Schedule has three horizontal bands, one per night
- Left column: huge Blood day abbreviation (FRI, SAT, SUN) with mono date below
- Right column: GATES time + RODEO time as Anton display, with mono labels above
- 8px Ink rule between days
- Bottom Ink footer strip with "SEE FULL SCHEDULE" link

- [ ] **Step 4: Commit**

```bash
git add src/components/home/SchedulePreview.tsx
git commit -m "feat(schedule): stacked day-slabs with Blood day markers

Three horizontal bands replace the 3-up colored card grid. Each day
has a huge Blood day abbreviation on the left and GATES/RODEO times
on the right. Schedule data filtered by title substring so we only
render real times (no fabricated events)."
```

---

### Task 8: Restyle Gallery as Ink mosaic with closing CTA

Ink background, offset mosaic grid, Anton tag line + Blood CTA below.

**Files:**
- Modify: `src/components/home/Gallery.tsx`

**Interfaces:**
- Consumes: `images: NormalizedGalleryImage[]` (unchanged). Signature preserved.
- Produces: `<Gallery images={...} />` with Ink background and embedded CTA linking to `#tickets`. Lightbox behavior preserved.

- [ ] **Step 1: Rewrite Gallery**

Replace `src/components/home/Gallery.tsx`:

```typescript
"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import type { NormalizedGalleryImage } from "@/lib/data";

export function Gallery({ images }: { images: NormalizedGalleryImage[] }) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const close = () => setActiveIdx(null);
  const active = activeIdx !== null ? images[activeIdx] : null;

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  if (images.length === 0) return null;

  return (
    <section id="gallery" className="bg-ink py-20 px-6 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-[11px] tracking-[0.3em] text-bone/60 uppercase">
          From the Arena
        </p>
        <h2 className="font-display text-bone text-5xl md:text-7xl mt-3 mb-12 uppercase">
          See It Live
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          {images.slice(0, 6).map((img, idx) => {
            const colSpan =
              img.orientation === "landscape" ? "md:col-span-3" : "md:col-span-2";
            const rowSpan =
              img.orientation === "portrait"
                ? "md:row-span-2 aspect-[2/3]"
                : "aspect-[3/2]";
            return (
              <button
                key={img.src}
                onClick={() => setActiveIdx(idx)}
                className={`relative ${colSpan} ${rowSpan} overflow-hidden cursor-zoom-in group`}
                aria-label={`Open ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </button>
            );
          })}
        </div>
        <div className="mt-16 text-center">
          <p className="font-display text-bone text-3xl md:text-5xl uppercase mb-6">
            See It Live - March 19-21
          </p>
          <a
            href="#tickets"
            className="inline-block bg-blood text-bone font-display text-lg md:text-xl uppercase px-10 py-5 hover:bg-bone hover:text-ink transition-colors"
          >
            Get Tickets
          </a>
        </div>
      </div>
      {active && (
        <div
          className="fixed inset-0 z-50 bg-ink/95 flex items-center justify-center p-4"
          onClick={close}
        >
          <div className="relative w-full max-w-5xl aspect-video">
            <Image src={active.src} alt={active.alt} fill className="object-contain" />
          </div>
          <button
            onClick={close}
            className="absolute top-6 right-6 font-mono text-bone text-xs tracking-[0.2em] uppercase border-b-2 border-bone pb-1"
          >
            Close
          </button>
        </div>
      )}
    </section>
  );
}
```

- [ ] **Step 2: Manual verification**

Run: `npm run dev`
Confirm:
- Gallery has Ink background with mono eyebrow in Bone/60
- Image tiles still render in the mix of landscape/portrait proportions
- Below the grid: large Anton "See It Live - March 19-21" tag line + Blood GET TICKETS CTA
- GET TICKETS button scrolls to #tickets
- Lightbox still works on click, closes on Escape

- [ ] **Step 3: Commit**

```bash
git add src/components/home/Gallery.tsx
git commit -m "feat(gallery): Ink-backed mosaic with closing Blood CTA

Dark background makes the photography pop. Mosaic structure preserved.
Adds an Anton tag line + Blood Get Tickets CTA under the grid so the
emotional pull of the images converts to action in the same block."
```

---

### Task 9: Restyle SponsorsWall with tiered Blood underlines and rename tier

Three tiers: Presenting / Gold / Silver. Rename the current `"Title"` tier to `"Presenting"` in `mockSponsors`. Blood 8px underline rules under each tier header.

**Files:**
- Modify: `src/lib/mock/sponsors.ts` - type and data: `"Title"` to `"Presenting"`
- Modify: `src/components/home/SponsorsWall.tsx`

**Interfaces:**
- Consumes: `sponsors: NormalizedSponsor[]` - tier values become `"Presenting" | "Gold" | "Silver"`
- Produces: same signature, updated tier string

- [ ] **Step 1: Update the SponsorTier type and data**

In `src/lib/mock/sponsors.ts`, line 1:
```typescript
// Before:
export type SponsorTier = "Title" | "Gold" | "Silver";

// After:
export type SponsorTier = "Presenting" | "Gold" | "Silver";
```

In the two existing `Title` entries (Honeycutt Horses and Gold Spur Productions, lines 12 and 17), change `tier: "Title"` to `tier: "Presenting"`.

Add a comment above the entries noting the change:
```typescript
// Presenting sponsors (previously labeled "Title" in the data model)
```

- [ ] **Step 2: Rewrite SponsorsWall**

Replace `src/components/home/SponsorsWall.tsx`:

```typescript
import Image from "next/image";
import type { NormalizedSponsor } from "@/lib/data";

const TIER_ORDER = ["Presenting", "Gold", "Silver"] as const;

const TIER_CELL_HEIGHT: Record<(typeof TIER_ORDER)[number], string> = {
  Presenting: "h-32 md:h-48",
  Gold: "h-24 md:h-32",
  Silver: "h-16 md:h-20",
};

const TIER_COLS: Record<(typeof TIER_ORDER)[number], string> = {
  Presenting: "grid-cols-1 md:grid-cols-2",
  Gold: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
  Silver: "grid-cols-3 md:grid-cols-5 lg:grid-cols-7",
};

export function SponsorsWall({ sponsors }: { sponsors: NormalizedSponsor[] }) {
  return (
    <section id="sponsors" className="bg-sand py-20 px-6 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
          Partners
        </p>
        <h2 className="font-display text-5xl md:text-7xl mt-3 mb-14 uppercase">
          Proudly Sponsored By
        </h2>
        {TIER_ORDER.map((tier) => {
          const inTier = sponsors.filter((s) => s.tier === tier);
          if (inTier.length === 0) return null;
          return (
            <div key={tier} className="mb-16">
              <h3 className="font-display text-2xl md:text-3xl uppercase text-ink inline-block pb-2 border-b-[8px] border-blood mb-10">
                {tier}
              </h3>
              <div className={`grid gap-8 items-center ${TIER_COLS[tier]}`}>
                {inTier.map((s) => (
                  <div
                    key={s.name}
                    className={`relative ${TIER_CELL_HEIGHT[tier]} grayscale hover:grayscale-0 transition`}
                  >
                    <Image
                      src={s.logo}
                      alt={`${s.name} logo`}
                      fill
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Run tests**

Run: `npm test`
Expected: all tests pass. If a test asserted the string `"Title"` anywhere, update that test. (At plan time, no such test was found.)

- [ ] **Step 4: Manual verification**

Run: `npm run dev`
Confirm:
- Sponsors section has Sand background
- Three tier sections: PRESENTING (2 large logos), GOLD (5-column grid, mid size), SILVER (dense 7-column grid, small size)
- Each tier header has an 8px Blood underline flush to the text
- Logos still desaturate to grayscale with color on hover

- [ ] **Step 5: Commit**

```bash
git add src/lib/mock/sponsors.ts src/components/home/SponsorsWall.tsx
git commit -m "feat(sponsors): tiered wall with Blood underlines, rename Title tier to Presenting

Tier headers (PRESENTING / GOLD / SILVER) get 8px Blood underlines so
the hierarchy is visible at a glance. Logo cell sizes scale per tier
(Presenting biggest, Silver smallest) to reinforce the ranking without
a Gold rail or boxed card look."
```

---

### Task 10: Restyle VendorRv as 50/50 split

Two vendor and RV halves of a single section, separated by an 8px Ink vertical rule.

**Files:**
- Modify: `src/components/home/VendorRvSection.tsx`

**Interfaces:**
- Consumes: `links: NormalizedExternalLinks` (unchanged)
- Produces: now a single `<section>` wrapper with internal split instead of two separate sections

- [ ] **Step 1: Rewrite VendorRvSection**

Replace `src/components/home/VendorRvSection.tsx`:

```typescript
import type { NormalizedExternalLinks } from "@/lib/data";

export function VendorRvSection({ links }: { links: NormalizedExternalLinks }) {
  return (
    <section id="vendor" className="bg-bone py-20 px-6 scroll-mt-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_8px_1fr] gap-10 md:gap-0">
        <div className="md:pr-10">
          <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
            Vendor Information
          </p>
          <h2 className="font-display text-4xl md:text-6xl mt-3 mb-6 uppercase">
            Sell at the Stampede
          </h2>
          <p className="font-body text-base text-ink/85 leading-relaxed">
            Vendor applications for the 2027 Havasu Stampede are reviewed on a
            rolling basis. Priority is given to Arizona-based food and craft
            vendors.
          </p>
          <a
            href={links.vendorApplicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-ink pb-1 hover:text-blood hover:border-blood transition-colors"
          >
            Apply Now <span aria-hidden="true">-&gt;</span>
          </a>
        </div>
        <div className="hidden md:block bg-ink" aria-hidden="true" />
        <div className="md:pl-10" id="rv">
          <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
            RV Information
          </p>
          <h2 className="font-display text-4xl md:text-6xl mt-3 mb-6 uppercase">
            Stay at the Grounds
          </h2>
          <p className="font-body text-base text-ink/85 leading-relaxed">
            Dry camping passes are available for all three nights of the
            Stampede. First come, first served. Shared water and dump facilities.
            No hookups on-site.
          </p>
          <a
            href={links.rvReservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-ink pb-1 hover:text-blood hover:border-blood transition-colors"
          >
            Reserve RV Pass <span aria-hidden="true">-&gt;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Manual verification**

Run: `npm run dev`
Confirm:
- Single Bone-backed section with vendor on left, RV on right
- 8px Ink vertical rule down the middle (desktop; stacks vertically on mobile)
- Each half: mono eyebrow + Anton heading + one Inter paragraph + mono underline CTA
- Both anchor ids (`#vendor` and `#rv`) still work from the nav

- [ ] **Step 3: Commit**

```bash
git add src/components/home/VendorRvSection.tsx
git commit -m "feat(vendor-rv): 50/50 split with 8px Ink rule

Collapses the two adjacent Bone sections into a single block with an
internal vertical rule. Treats both offerings as parallel secondary
monetization funnels rather than stacked afterthoughts."
```

---

### Task 11: Restyle SocialWall as Ink 3-up grid

Ink background, mono handle eyebrow, 3-up post grid without cards or shadows.

**Files:**
- Modify: `src/components/home/SocialWall.tsx`

**Interfaces:**
- Consumes: `posts: SocialPost[]`, `contact: NormalizedContact` (unchanged)
- Produces: same signature

- [ ] **Step 1: Rewrite SocialWall**

Replace `src/components/home/SocialWall.tsx`:

```typescript
import Image from "next/image";
import type { SocialPost } from "@/lib/social/types";
import type { NormalizedContact } from "@/lib/data";
import { ExternalLink } from "@/components/primitives/ExternalLink";

export function SocialWall({
  posts,
  contact,
}: {
  posts: SocialPost[];
  contact: NormalizedContact;
}) {
  if (posts.length === 0) {
    return (
      <section id="social" className="bg-ink text-bone py-20 px-6 scroll-mt-24">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-mono text-[11px] tracking-[0.3em] text-bone/60 uppercase">
            @LakeHavasuStampede
          </p>
          <h2 className="font-display text-5xl md:text-7xl mt-3 mb-10 uppercase">
            Follow the Chase
          </h2>
          <div className="flex justify-center gap-8">
            <ExternalLink
              href={contact.facebookUrl}
              className="font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-bone pb-1"
            >
              Facebook
            </ExternalLink>
            <ExternalLink
              href={contact.instagramUrl}
              className="font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-bone pb-1"
            >
              Instagram
            </ExternalLink>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="social" className="bg-ink text-bone py-20 px-6 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-[11px] tracking-[0.3em] text-bone/60 uppercase">
          @LakeHavasuStampede
        </p>
        <h2 className="font-display text-5xl md:text-7xl mt-3 mb-12 uppercase">
          Follow the Chase
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.slice(0, 3).map((post) => (
            <a
              key={post.id}
              href={post.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              {post.imageUrl && (
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={post.imageUrl}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
              )}
              <p className="font-mono text-[11px] tracking-[0.2em] text-bone/60 uppercase mt-4">
                {post.source}
              </p>
              <p className="font-body text-sm mt-2 line-clamp-4 text-bone/90">
                {post.text}
              </p>
            </a>
          ))}
        </div>
        <div className="mt-12 text-center">
          <ExternalLink
            href={contact.instagramUrl}
            className="font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-bone pb-1"
          >
            Follow the Chase <span aria-hidden="true">-&gt;</span>
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Manual verification**

Run: `npm run dev`
Confirm:
- Social section is Ink-backed, Bone type
- When there are posts: 3-up grid, images are square, no card borders or shadows
- When there are no posts: fallback with Facebook + Instagram mono links
- Mono handle "@LakeHavasuStampede" sits above the Anton heading

- [ ] **Step 3: Commit**

```bash
git add src/components/home/SocialWall.tsx
git commit -m "feat(social): Ink-backed 3-up post grid with mono handle eyebrow

Dark background makes the user-generated photos pop. Removes the
bordered card look (the posts are the content, not the cards).
Fallback copy when no posts available uses the same voice."
```

---

### Task 12: Remove deprecated color aliases from globals.css

With all components migrated, drop the old color tokens. This is a cleanup pass; if any component still references `bg-terracotta` or similar, the build will catch it.

**Files:**
- Modify: `src/app/globals.css` - remove the five legacy alias lines
- Modify: `src/components/layout/MobileMenu.tsx` - if it still uses legacy tokens, migrate

**Interfaces:**
- Consumes: Tasks 1-11 complete (all components migrated)
- Produces: only canonical Ink / Bone / Sand / Blood utilities exist

- [ ] **Step 1: Grep for legacy token usage**

Run:
```bash
grep -rn "terracotta\|charcoal\|cream\|turquoise\|ochre" src/ --include="*.tsx" --include="*.ts"
```

Expected: zero or few matches in actual source files (not test files, not comments). Any live uses must be migrated before removing the aliases.

If MobileMenu.tsx still references legacy tokens (likely - we didn't touch it directly), migrate it now:

In `src/components/layout/MobileMenu.tsx`, swap:
- `bg-cream` to `bg-bone`
- `border-charcoal` to `border-ink`
- `bg-terracotta` to `bg-blood`
- `text-cream` to `text-bone`

For reference, the mobile menu Tickets CTA block (lines ~41-51) should look like:

```tsx
<Link
  key={item.label}
  href={item.href}
  target="_blank"
  rel="noopener noreferrer"
  onClick={() => setOpen(false)}
  className="bg-blood text-bone font-display text-3xl px-5 py-4 inline-block uppercase"
>
  Buy Tickets
</Link>
```

(Also strip the "↗" arrow glyph and replace with plain text; the no-icon rule applies.)

- [ ] **Step 2: Grep again to confirm clean**

Run the grep from Step 1. All remaining matches should be in: (a) `docs/`, (b) `.tmp-review/`, (c) `node_modules/`, (d) commit messages. If any `src/` file still uses legacy tokens, migrate before continuing.

- [ ] **Step 3: Remove legacy aliases from globals.css**

In `src/app/globals.css`, delete the entire "Legacy aliases" block added in Task 1 (the six lines defining `--color-terracotta`, `--color-charcoal`, `--color-cream`, `--color-turquoise`, `--color-ochre` and the comment above them).

- [ ] **Step 4: Run build and tests**

Run: `npm run build && npm test`
Expected: build succeeds (no missing utility errors), all tests pass.

- [ ] **Step 5: Manual verification**

Run: `npm run dev`
Confirm on home page:
- Entire site renders with only Ink / Bone / Sand / Blood
- MobileMenu opens correctly on narrow viewport, Tickets button is Blood
- No visual regression from Task 11 state

- [ ] **Step 6: Commit**

```bash
git add src/app/globals.css src/components/layout/MobileMenu.tsx
git commit -m "chore(theme): remove deprecated color aliases, migrate MobileMenu

All home components migrated to Ink/Bone/Sand/Blood. Drops the
legacy aliases added in the initial palette commit. MobileMenu
picks up the canonical token names and loses the unicode arrow glyph."
```

---

### Task 13 (follow-up, gated): Image sourcing from havasustampede.com

This task is intentionally last and intentionally gated. Do NOT start until the user has answered the photo rights question in the spec.

**Open question:** `docs/Havasu/Ian McGivney_2022_Havasu Stampede (9 of 12).avif` is credited to a photographer. Who owns the right to use it? Same question for Scott Flag Payson photos and anything pulled from the live site.

Three acceptable resolutions:
- (a) Rodeo owns all - use freely, generic alt text.
- (b) Must credit photographers - add a Mono credit line under each image AND credit in alt text.
- (c) Skip photographer-credited shots - only use rodeo-owned ones.

Once the user picks one, this task becomes:

**Files:**
- Create: `scripts/fetch-site-images.ts` - optional Node helper for pulling real images from the live site if that path is chosen
- Modify: `public/images/gallery/*.avif` - add 4-8 new action shots
- Modify: `src/lib/mock/gallery.ts` - expand `mockGallery` with new entries
- Modify: `src/components/home/Gallery.tsx` - add credit line rendering (only if resolution (b))

Steps are intentionally not fleshed out until the rights decision is made. Each pulled image needs:
- `src` path under `public/images/gallery/`
- `alt` text (generic or with credit per resolution)
- `orientation` (`landscape` or `portrait`)
- optional `credit` field if resolution (b) is chosen (requires updating `GalleryImage` type)

---

## Self-review

Checked after writing the plan.

**Spec coverage (walked section by section):**
- Problem - addressed by Tasks 1, 3, 4, 5 (foundation + hero + countdown-tickets).
- Design direction - established in Task 1 (palette + fonts).
- Palette - Task 1.
- Typography - Task 1.
- Information architecture (reorder) - Task 5 Step 5 (page.tsx render order).
- Sticky ticket bar - Task 3.
- Hero - Task 4.
- Countdown + Tickets fused - Task 5.
- At-a-glance - Task 6.
- About - Task 6.
- Schedule - Task 7.
- Gallery - Task 8.
- Sponsors - Task 9 (including `Title` to `Presenting` rename).
- Vendor + RV - Task 10.
- Social - Task 11.
- FAQ - Task 6.
- Contact - Task 6.
- Content sourcing: images - Task 13 (gated on rights).
- Content sourcing: sponsors - cross-check not scheduled as separate task; the existing `mockSponsors` is already comprehensive and reviewed. Listed as implicit under Task 9 renaming.
- Fix: ticket URL - Task 2.
- Success criteria (6 items) - verified across tasks: first-load CTA (Tasks 3, 4), 4 distinct backgrounds (Tasks 1, 5-11), three type roles (Task 1 + all section tasks), Blood usage rules (all tasks follow), ticket URLs match (Task 2), no content regression (every task preserves props signatures).

**Placeholder scan:** None found. Task 13 explicitly flagged as gated; the gate is the resolution, not a placeholder.

**Type consistency:** `NormalizedScheduleDay`, `NormalizedSponsor`, `NormalizedExternalLinks`, `NormalizedEvent`, `NormalizedHero`, `NormalizedContact`, `NormalizedFaq`, `NormalizedGalleryImage`, `SocialPost` all used consistently with their existing definitions. `SponsorTier` string changes from `"Title"` to `"Presenting"` is coordinated across Task 9 (both data file and component). `Countdown`'s new `ticketsUrl` prop added in Task 5 and passed from `page.tsx` in the same task.

Plan complete.
