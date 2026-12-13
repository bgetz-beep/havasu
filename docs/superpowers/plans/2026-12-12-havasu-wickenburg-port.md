# Lake Havasu Stampede · Wickenburg-Pattern Port Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the Lake Havasu Stampede site as a near-clone of `wickenburgrodeo-main`, repainted with Havasu-logo tokens (ink / rodeo-red / havasu-blue / cream) and typography (Alfa Slab + Playfair + Oswald), Sanity removed, content moved to typed TS files.

**Architecture:** Next.js 16 App Router, React 19, Tailwind 4, shadcn/ui primitives (Base UI), Framer Motion for animation, content-as-TS in `src/content/*.ts`, SeatMaxx per-performance ticket links wired via `src/lib/config.ts`. Reference implementation at `C:\Users\braxt\Projects\wickenburgrodeo-main` - most files are literal ports with identifier swaps.

**Tech Stack:** Next.js 16.4.6, React 19.3.0, TypeScript 5, Tailwind 4, framer-motion, @base-ui/react, lucide-react, next/font/google (Alfa Slab One, Playfair Display, Source Serif 4, Oswald), vitest + @testing-library/react.

## Global Constraints

- **No AI aesthetic.** Editorial / photography-first. No icon-studded cards, no gradient CTAs, no shadcn-template SaaS blocks. Follow Wickenburg's visual grammar.
- **No em-dashes or en-dashes anywhere.** Use plain hyphens `-` in all content, copy, comments, commit messages, and code. If a Wickenburg source file contains `–` or `—`, replace with `-` during the port.
- **Schedule ground truth (2027):** Friday 3/19 7:00 PM, Saturday 3/20 7:00 PM, Sunday 3/21 3:00 PM. Gates open two hours before each performance. **No mutton busting.** Do not copy Wickenburg's mutton-bustin references.
- **Site URL:** `https://www.havasustampede.com/` (used in canonical, metadataBase, sitemap, JSON-LD, llms.txt).
- **Branch:** work on `feat/dev` (renamed from `feature/sharper-redesign` in Task 1).
- **Commits:** one commit per task, conventional-commit style, no em-dashes, no co-author line requested.
- **Never remove the `BEGIN:nextjs-agent-rules` / `END:nextjs-agent-rules` block in `AGENTS.md`** - `next dev` regenerates it. Leave it in diffs.

---

## File Structure

### Create
```
src/
  app/
    about/page.tsx
    contact/page.tsx
    event-info/page.tsx
    faqs/page.tsx
    news/page.tsx
    news/[slug]/page.tsx
    press-kit/page.tsx
    schedule/page.tsx
    globals.css                 (rewrite)
    layout.tsx                  (rewrite)
    llms.txt/route.ts           (rewrite)
    opengraph-image.tsx         (rewrite)
    page.tsx                    (rewrite)
    robots.ts                   (keep, update canonical)
    sitemap.ts                  (rewrite)
  components/
    ui/
      accordion.tsx
      button.tsx
      dialog.tsx
      input.tsx
      label.tsx
      sheet.tsx
      textarea.tsx
    container.tsx
    section.tsx
    reveal.tsx
    page-header.tsx
    header.tsx
    footer.tsx
    sticky-ticket-bar.tsx
    hero.tsx
    ticket-cards.tsx
    gallery-carousel.tsx
    lightbox.tsx
    home-schema.tsx
    schedule-day.tsx
    add-to-calendar.tsx
    faq-accordion.tsx
    contact-form.tsx
    directions-button.tsx
    embed-frame.tsx
    __tests__/
      contact-form.test.tsx
      faq-accordion.test.tsx
  content/
    site.ts
    home.ts
    schedule.ts
    faqs.ts
    sponsors.ts
    news.ts
    press-kit.ts
    about.ts
    contact.ts
    event-info.ts
  lib/
    config.ts
    types.ts
    utils.ts
    calendar.ts
    __tests__/
      calendar.test.ts
public/
  images/logo/lhs-logo.webp     (from the Lake Havasu Stampede logo)
  favicon.ico                   (regenerated from logo)
```

### Delete
```
src/app/rv/
src/app/vendor/
src/app/sponsors/
src/app/studio/
src/app/faq/                    (replaced by src/app/faqs/)
src/app/fonts/                  (if present; replaced by next/font/google)
sanity.config.ts
sanity/
src/sanity/                     (if present)
src/components/home/            (old sections; replaced by flat components)
src/components/layout/          (old layout; replaced by flat components)
src/components/primitives/      (old primitives; replaced by flat components)
src/components/seo/             (old JsonLd component; replaced by home-schema)
src/lib/data.ts                 (replaced by content/*.ts imports)
src/lib/social.ts               (SocialWall removed)
src/lib/jsonld.ts               (replaced by inline per-page schemas)
src/lib/seo.ts                  (replaced by Wickenburg-style layout metadata)
src/lib/site.ts                 (replaced by src/content/site.ts)
```

### package.json dependency changes
- **Add:** `framer-motion`
- **Remove:** `@sanity/image-url`, `@sanity/vision`, `next-sanity`, `sanity`, `styled-components`, `shadcn`, `tw-animate-css`, `cn` (replaced by local `cn` util)
- **DevDependencies - add:** none beyond existing
- **DevDependencies - remove:** `@railway/cli` (not used after we drop Railway workflows; keep if the user confirms Railway deploy)

Note: `tw-animate-css` is kept **in** if the globals.css port depends on it. Verify in Task 3.

---

## Phase 1: Teardown and Scaffold

### Task 1: Rename branch, delete Sanity + old UI, verify clean baseline

**Files:**
- Rename: branch `feature/sharper-redesign` → `feat/dev`
- Delete: `sanity.config.ts`, `sanity/` (root), `src/sanity/` (if present), `src/app/studio/`, `src/app/rv/`, `src/app/vendor/`, `src/app/sponsors/`, `src/app/faq/`, `src/app/opengraph-image.tsx`, `src/app/llms.txt/`, `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/globals.css`, `src/components/home/`, `src/components/layout/`, `src/components/primitives/`, `src/components/seo/`, `src/lib/data.ts`, `src/lib/social.ts`, `src/lib/jsonld.ts`, `src/lib/seo.ts`, `src/lib/site.ts`
- Modify: `package.json` (remove Sanity + styled-components + shadcn/tw-animate-css + cn deps)

**Interfaces:**
- Consumes: nothing
- Produces: a clean `feat/dev` branch with no Sanity code, no legacy components, and a broken build (expected). Downstream tasks will rebuild from zero.

- [ ] **Step 1: Rename branch**

Run:
```bash
cd /c/Users/braxt/Projects/havasu-main
git branch -m feature/sharper-redesign feat/dev
git branch --show-current   # expect: feat/dev
```

- [ ] **Step 2: Delete Sanity files**

Run:
```bash
rm -f sanity.config.ts
rm -rf sanity/ src/sanity/
rm -rf src/app/studio/
```

- [ ] **Step 3: Delete old route folders replaced by the new route set**

Run:
```bash
rm -rf src/app/rv/
rm -rf src/app/vendor/
rm -rf src/app/sponsors/
rm -rf src/app/faq/
```

- [ ] **Step 4: Delete old home / layout / primitive components and seo**

Run:
```bash
rm -rf src/components/home/
rm -rf src/components/layout/
rm -rf src/components/primitives/
rm -rf src/components/seo/
```

- [ ] **Step 5: Delete legacy lib files**

Run:
```bash
rm -f src/lib/data.ts src/lib/social.ts src/lib/jsonld.ts src/lib/seo.ts src/lib/site.ts
```

- [ ] **Step 6: Delete top-level app files that will be rewritten**

Run:
```bash
rm -f src/app/page.tsx src/app/layout.tsx src/app/globals.css
rm -f src/app/opengraph-image.tsx
rm -rf src/app/llms.txt
```

- [ ] **Step 7: Strip Sanity + unused deps from package.json**

Edit `package.json` - remove these keys from `dependencies`:
- `@sanity/image-url`
- `@sanity/vision`
- `next-sanity`
- `sanity`
- `styled-components`
- `shadcn`
- `tw-animate-css`
- `cn`

Keep: `@base-ui/react`, `class-variance-authority`, `lucide-react`, `next`, `react`, `react-dom`.

- [ ] **Step 8: Reinstall to prune node_modules**

Run:
```bash
rm -rf node_modules package-lock.json
npm install
```

- [ ] **Step 9: Verify baseline is broken for expected reasons only**

Run:
```bash
npm run lint 2>&1 | head -30   # expect errors about missing files only, no module resolution to sanity
```

Expected: no reference to sanity, next-sanity, or styled-components in any remaining source file.

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "chore(teardown): remove sanity, old components, and legacy routes

Branch renamed from feature/sharper-redesign to feat/dev. Deletes sanity
config and schemas, the /studio route, the old home/layout/primitives/seo
component folders, src/lib/data|social|jsonld|seo|site, and the rv/vendor/
sponsors/faq routes. Prunes sanity, styled-components, shadcn, tw-animate-css,
and cn from package.json. Build intentionally broken; rebuilt in subsequent
tasks."
```

---

### Task 2: Install new dependencies and scaffold `src/components/ui/` primitives

**Files:**
- Modify: `package.json` (add `framer-motion`)
- Create: `src/components/ui/button.tsx`, `src/components/ui/accordion.tsx`, `src/components/ui/dialog.tsx`, `src/components/ui/input.tsx`, `src/components/ui/label.tsx`, `src/components/ui/sheet.tsx`, `src/components/ui/textarea.tsx`
- Create: `src/lib/utils.ts`
- Modify: `components.json` (align with Wickenburg's aliases)

**Interfaces:**
- Consumes: nothing
- Produces: shadcn-style UI primitives importable as `@/components/ui/<name>`; `cn` utility importable as `@/lib/utils`.

- [ ] **Step 1: Install framer-motion**

Run:
```bash
npm install framer-motion
```

- [ ] **Step 2: Create `src/lib/utils.ts`**

Create file with exactly:
```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

Install the deps:
```bash
npm install clsx tailwind-merge
```

- [ ] **Step 3: Align `components.json` with Wickenburg's aliases**

Overwrite `components.json` with:
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "base-nova",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "src/app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "iconLibrary": "lucide",
  "rtl": false,
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "menuColor": "default",
  "menuAccent": "subtle",
  "registries": {}
}
```

- [ ] **Step 4: Copy UI primitives from Wickenburg**

Copy these files verbatim from `C:\Users\braxt\Projects\wickenburgrodeo-main\src\components\ui\` into `C:\Users\braxt\Projects\havasu-main\src\components\ui\`:
- `accordion.tsx`
- `button.tsx`
- `dialog.tsx`
- `input.tsx`
- `label.tsx`
- `sheet.tsx`
- `textarea.tsx`

Run:
```bash
cp -r /c/Users/braxt/Projects/wickenburgrodeo-main/src/components/ui/* /c/Users/braxt/Projects/havasu-main/src/components/ui/
```

- [ ] **Step 5: Verify primitives resolve**

Run:
```bash
cd /c/Users/braxt/Projects/havasu-main
npx tsc --noEmit 2>&1 | grep -E "ui/(button|accordion|dialog|input|label|sheet|textarea)" | head -5
```

Expected: no missing-module errors for the ui files themselves (other errors elsewhere in the tree are fine for now).

- [ ] **Step 6: Commit**

```bash
git add src/components/ui/ src/lib/utils.ts components.json package.json package-lock.json
git commit -m "feat(ui): add shadcn/base-ui primitives and framer-motion

Installs framer-motion, clsx, tailwind-merge. Adds cn utility and ports the
Wickenburg ui/ primitives (accordion, button, dialog, input, label, sheet,
textarea). Aligns components.json aliases."
```

---

## Phase 2: Design System Foundation

### Task 3: Rewrite `globals.css` with Havasu palette + wire fonts in `layout.tsx`

**Files:**
- Create: `src/app/globals.css`
- Create: `src/app/layout.tsx`
- Modify: none

**Interfaces:**
- Consumes: `@/content/site` (SITE), `@/lib/config` (SITE_URL) - but those files don't exist yet. For this task, stub them inline here as a self-contained layout, then later tasks replace imports.
- Produces: `--font-display` (Alfa Slab One), `--font-serif` (Playfair Display), `--font-body` (Source Serif 4), `--font-eyebrow` (Oswald) available via Tailwind `font-display`, `font-serif`, `font-body`, `font-eyebrow`. Color tokens as listed in the spec.

- [ ] **Step 1: Create `src/app/globals.css`**

```css
@import "tailwindcss";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-display: var(--font-alfa-slab);
  --font-serif: var(--font-playfair);
  --font-body: var(--font-source-serif);
  --font-eyebrow: var(--font-oswald);
  --font-sans: var(--font-source-serif);
  --color-sidebar-ring: var(--sidebar-ring);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar: var(--sidebar);
  --color-ring: var(--ring);
  --color-input: var(--input);
  --color-border: var(--border);
  --color-destructive: var(--destructive);
  --color-accent-foreground: var(--accent-foreground);
  --color-accent: var(--accent);
  --color-muted-foreground: var(--muted-foreground);
  --color-muted: var(--muted);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-secondary: var(--secondary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary: var(--primary);
  --color-popover-foreground: var(--popover-foreground);
  --color-popover: var(--popover);
  --color-card-foreground: var(--card-foreground);
  --color-card: var(--card);
  --radius-sm: calc(var(--radius) * 0.6);
  --radius-md: calc(var(--radius) * 0.8);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) * 1.4);
  --radius-2xl: calc(var(--radius) * 1.8);
}

:root {
  /* Lake Havasu Stampede palette, keyed to the LHS logo */
  --background: #f5eedf;       /* cream */
  --foreground: #0e0e0e;       /* ink */
  --card: #ffffff;
  --card-foreground: #0e0e0e;
  --popover: #ffffff;
  --popover-foreground: #0e0e0e;
  --primary: #0e0e0e;          /* ink */
  --primary-foreground: #f5eedf;
  --secondary: #ebe3d1;        /* sand */
  --secondary-foreground: #0e0e0e;
  --muted: #ebe3d1;
  --muted-foreground: #4b4640;
  --accent: #b12a24;           /* rodeo red */
  --accent-foreground: #f5eedf;
  --destructive: #a1180f;
  --border: #d9cfb9;
  --input: #d9cfb9;
  --ring: #b12a24;
  --radius: 0.5rem;
  /* Secondary accent reserved for Section tone="blue" and highlights */
  --havasu-blue: #1e5a8a;
  --sidebar: #f5eedf;
  --sidebar-foreground: #0e0e0e;
  --sidebar-primary: #0e0e0e;
  --sidebar-primary-foreground: #f5eedf;
  --sidebar-accent: #ebe3d1;
  --sidebar-accent-foreground: #0e0e0e;
  --sidebar-border: #d9cfb9;
  --sidebar-ring: #b12a24;
}

@layer base {
  * {
    @apply border-border;
    outline-color: color-mix(in oklab, var(--ring) 50%, transparent);
  }
  body {
    @apply bg-background text-foreground;
    font-family: var(--font-source-serif), Georgia, serif;
  }
  html {
    @apply font-sans;
  }
}
```

- [ ] **Step 2: Create `src/app/layout.tsx` with font wiring**

```tsx
import type { Metadata } from "next";
import { Alfa_Slab_One, Playfair_Display, Source_Serif_4, Oswald } from "next/font/google";
import "./globals.css";

const alfaSlab = Alfa_Slab_One({
  variable: "--font-alfa-slab",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.havasustampede.com/"),
  title: {
    default: "Lake Havasu Stampede · PRCA Rodeo · March 19-21, 2027",
    template: "%s | Lake Havasu Stampede",
  },
  description:
    "PRCA-sanctioned rodeo in Lake Havasu City, Arizona on March 19-21, 2027. Three nights of professional rodeo.",
  alternates: { canonical: "https://www.havasustampede.com/" },
  openGraph: {
    type: "website",
    siteName: "Lake Havasu Stampede",
    url: "https://www.havasustampede.com/",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${alfaSlab.variable} ${playfair.variable} ${sourceSerif.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
```

Note: `Header` and `Footer` not yet imported - they're wired in Task 7. This lets the site boot in isolation while the design system is being built.

- [ ] **Step 3: Verify dev server boots**

Run:
```bash
npm run dev -- -p 3003 &
sleep 5
curl -s http://localhost:3003 | head -5
kill %1
```

Expected: HTML output (even if empty body); no font-loading errors in terminal.

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx
git commit -m "feat(theme): install Havasu palette and typography

Rewrites globals.css with the Lake Havasu Stampede palette (cream/ink/
rodeo-red/sand, havasu-blue reserved) and wires Alfa Slab One, Playfair
Display, Source Serif 4, and Oswald via next/font/google. Root layout
sets metadataBase to havasustampede.com."
```

---

### Task 4: Create `src/lib/` files (config, types, calendar) + calendar unit tests

**Files:**
- Create: `src/lib/config.ts`
- Create: `src/lib/types.ts`
- Create: `src/lib/calendar.ts`
- Create: `src/lib/__tests__/calendar.test.ts`

**Interfaces:**
- Consumes: nothing
- Produces:
  - `SITE_URL: string`
  - `TICKETS_URL: string`
  - `PERFORMANCES: { friday: string; saturday: string; sunday: string }`
  - `ORDER_LOOKUP_EMBED: string`
  - `FORMSPREE_FORM_ID: string`
  - Types: `NavItem`, `ScheduleItem`, `ScheduleDay`, `FaqItem`, `GalleryImage`, `SponsorTier`, `NewsPost`
  - Calendar helpers: `CalendarEvent`, `googleUrl(e)`, `outlookUrl(e)`, `yahooUrl(e)`, `icsContent(e)`

- [ ] **Step 1: Create `src/lib/config.ts`**

```ts
export const SITE_URL = "https://www.havasustampede.com";

export const TICKETS_URL =
  "https://seatmaxx.com/e/lake-havasu-stampede/lake-havasu-stampede-2027-xpz7";

export const PERFORMANCES = {
  friday: `${TICKETS_URL}?performanceId=5636708a-a2a7-4356-81c7-f75de9a6d04c`,
  saturday: `${TICKETS_URL}?performanceId=b9bc44db-bcad-4c62-aeef-ec9434b5c45b`,
  sunday: `${TICKETS_URL}?performanceId=a97b426f-7283-46ec-a7c8-ba216c9f0329`,
} as const;

export const ORDER_LOOKUP_EMBED =
  "https://seatmaxx.com/embed/lake-havasu-stampede/order-lookup";

// Replace with real Formspree form ID before launching the contact form.
export const FORMSPREE_FORM_ID = "PLACEHOLDER_FORM_ID";
```

- [ ] **Step 2: Create `src/lib/types.ts`**

```ts
export type NavItem = { href: string; label: string };

export type ScheduleItem = {
  time: string;
  event: string;
  location?: string;
  description?: string;
  startIso?: string;
  endIso?: string;
  ticketsUrl?: string;
};

export type ScheduleDay = {
  date: string;      // "2027-03-19"
  label: string;     // "Friday, March 19"
  items: ScheduleItem[];
};

export type FaqItem = { question: string; answer: string };

export type GalleryImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  credit?: string;
};

export type SponsorTier = {
  name: string;
  benefits: string[];
  priceLabel?: string;
};

export type Sponsor = {
  name: string;
  logo?: string;
  url?: string;
  tier: string;
};

export type NewsPost = {
  slug: string;
  date: string;      // "2026-12-12"
  title: string;
  excerpt: string;
  body: string;      // plain text; paragraphs separated by blank lines
  cover?: string;
};
```

- [ ] **Step 3: Create `src/lib/calendar.ts`** by copying Wickenburg's `src/lib/calendar.ts` verbatim, then replacing the UID domain and PRODID:

```ts
export type CalendarEvent = {
  title: string;
  description?: string;
  location?: string;
  startIso: string;
  endIso: string;
};

const stamp = (iso: string) =>
  iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export function googleUrl(e: CalendarEvent): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${stamp(e.startIso)}/${stamp(e.endIso)}`,
    details: e.description ?? "",
    location: e.location ?? "",
  });
  return `https://www.google.com/calendar/render?${params.toString()}`;
}

export function outlookUrl(e: CalendarEvent): string {
  const params = new URLSearchParams({
    path: "/calendar/action/compose",
    rru: "addevent",
    subject: e.title,
    body: e.description ?? "",
    location: e.location ?? "",
    startdt: e.startIso,
    enddt: e.endIso,
  });
  return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
}

export function yahooUrl(e: CalendarEvent): string {
  const params = new URLSearchParams({
    v: "60",
    title: e.title,
    st: stamp(e.startIso),
    et: stamp(e.endIso),
    desc: e.description ?? "",
    in_loc: e.location ?? "",
  });
  return `https://calendar.yahoo.com/?${params.toString()}`;
}

export function icsContent(e: CalendarEvent): string {
  const uid = `${stamp(e.startIso)}-${e.title.replace(/[^a-z0-9]/gi, "")}@havasustampede.com`;
  const now = stamp(new Date().toISOString());
  const escape = (s: string) =>
    s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Lake Havasu Stampede//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${now}`,
    `DTSTART:${stamp(e.startIso)}`,
    `DTEND:${stamp(e.endIso)}`,
    `SUMMARY:${escape(e.title)}`,
    e.description ? `DESCRIPTION:${escape(e.description)}` : "",
    e.location ? `LOCATION:${escape(e.location)}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ].filter(Boolean);
  return lines.join("\r\n");
}
```

- [ ] **Step 4: Write failing test `src/lib/__tests__/calendar.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import { googleUrl, outlookUrl, yahooUrl, icsContent } from "../calendar";

const sample = {
  title: "Friday Rodeo",
  description: "Opening night",
  location: "Lake Havasu City, AZ",
  startIso: "2027-03-20T02:00:00Z",
  endIso: "2027-03-20T05:00:00Z",
};

describe("calendar helpers", () => {
  it("googleUrl encodes dates in stripped ISO format", () => {
    const url = googleUrl(sample);
    expect(url).toContain("action=TEMPLATE");
    expect(url).toContain("dates=20270320T020000Z%2F20270320T050000Z");
    expect(url).toContain("text=Friday+Rodeo");
  });

  it("outlookUrl includes subject, startdt, enddt", () => {
    const url = outlookUrl(sample);
    expect(url).toContain("subject=Friday+Rodeo");
    expect(url).toContain("startdt=2027-03-20T02%3A00%3A00Z");
    expect(url).toContain("enddt=2027-03-20T05%3A00%3A00Z");
  });

  it("yahooUrl includes stripped ISO dates", () => {
    const url = yahooUrl(sample);
    expect(url).toContain("st=20270320T020000Z");
    expect(url).toContain("et=20270320T050000Z");
  });

  it("icsContent emits havasustampede.com UID and LHS PRODID", () => {
    const ics = icsContent(sample);
    expect(ics).toContain("PRODID:-//Lake Havasu Stampede//EN");
    expect(ics).toMatch(/UID:20270320T020000Z-FridayRodeo@havasustampede\.com/);
    expect(ics).toContain("SUMMARY:Friday Rodeo");
    expect(ics).toContain("DESCRIPTION:Opening night");
  });

  it("icsContent escapes commas and semicolons in description", () => {
    const ics = icsContent({ ...sample, description: "Bull, bronc; barrel" });
    expect(ics).toContain("DESCRIPTION:Bull\\, bronc\\; barrel");
  });
});
```

- [ ] **Step 5: Run tests to verify they pass**

Run:
```bash
npx vitest run src/lib/__tests__/calendar.test.ts
```

Expected: 5 tests pass.

- [ ] **Step 6: Commit**

```bash
git add src/lib/ 
git commit -m "feat(lib): add config, types, and calendar helpers

SITE_URL, TICKETS_URL, PERFORMANCES (Fri/Sat/Sun seatmaxx deep links),
ORDER_LOOKUP_EMBED, FORMSPREE_FORM_ID (placeholder). Types for nav,
schedule, faq, gallery, sponsor, news. Calendar helpers emit Google /
Outlook / Yahoo URLs and an .ics with the havasustampede.com UID domain.
5 unit tests cover URL format and ics escaping."
```

---

### Task 5: Create `src/content/` files with Havasu ground-truth copy

**Files:**
- Create: `src/content/site.ts`
- Create: `src/content/home.ts`
- Create: `src/content/schedule.ts`
- Create: `src/content/faqs.ts`
- Create: `src/content/sponsors.ts`
- Create: `src/content/news.ts`
- Create: `src/content/press-kit.ts`
- Create: `src/content/about.ts`
- Create: `src/content/contact.ts`
- Create: `src/content/event-info.ts`

**Interfaces:**
- Consumes: `@/lib/types`
- Produces: typed content exports used by every page and component in Phase 4+

- [ ] **Step 1: Create `src/content/site.ts`**

```ts
import type { NavItem } from "@/lib/types";

export const SITE = {
  name: "Lake Havasu Stampede",
  shortName: "Lake Havasu Stampede",
  location: "Lake Havasu City, Arizona",
  eventDates: "March 19-21, 2027",
  venue: {
    name: "Lake Havasu Rodeo Arena",
    address: "TBD",
    city: "Lake Havasu City",
    state: "AZ",
    zip: "86403",
  },
  social: {
    instagram: "https://instagram.com/havasustampede",
    facebook: "https://facebook.com/havasustampede",
  },
  email: "info@havasustampede.com",
};

export const NAV: NavItem[] = [
  { href: "/schedule", label: "Schedule" },
  { href: "/event-info", label: "Event Info" },
  { href: "/about", label: "About" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];
```

Note: `venue.address` and `venue.zip` are placeholders; replace with real address when the user provides it. This is intentional and marked - do not fail the task because of them.

- [ ] **Step 2: Create `src/content/home.ts`**

```ts
import type { GalleryImage } from "@/lib/types";

export const HOME = {
  hero: {
    eyebrow: "Lake Havasu Stampede",
    title: "March 19 · 20 · 21",
    subtitle: "2027 · PRCA Rodeo · Lake Havasu City",
    cta: { label: "Get Tickets", href: "/schedule" },
    backgroundImage: "/images/home/hero.webp",
  },
  intro: {
    heading: "Three Nights on the Havasu Dirt",
    body: [
      "The Lake Havasu Stampede brings PRCA professional rodeo to the Arizona desert on March 19, 20, and 21, 2027. Friday and Saturday performances begin at 7:00 PM. Sunday rides at 3:00 PM. Gates open two hours before each show.",
      "Bull riding, bareback, saddle bronc, barrel racing, tie-down roping, team roping, and steer wrestling. Same cowboys and cowgirls you see on the national circuit, under the lights at Lake Havasu.",
    ],
  },
  gallery: {
    heading: "Scenes from the Arena",
    lede: "Photography from past Stampede performances.",
    // Images are migrated from the recent feat(gallery) commit. Replace src paths with
    // the actual files in /public/images once Task 5 ships; the entries below mirror
    // Wickenburg's shape so GalleryCarousel renders.
    images: [] as GalleryImage[],
  },
};
```

Gallery images: after this task, read the current repo's `public/images/` and the `7a519b1 feat(gallery)` commit, then populate `HOME.gallery.images` with real `{ src, width, height, alt, credit? }` entries. Run:
```bash
git show 7a519b1 --stat
```
and port the 6 image entries into `HOME.gallery.images`. If the previous data file (`src/lib/data.ts`) was already deleted in Task 1, recover the image array from `git show 7a519b1:src/lib/data.ts`.

- [ ] **Step 3: Create `src/content/schedule.ts`** (ground-truth 2027 times, no mutton busting)

```ts
import type { ScheduleDay } from "@/lib/types";
import { PERFORMANCES } from "@/lib/config";

// Arizona is MST year-round (UTC-7, no DST).
// 7:00 PM MST = 02:00 UTC next day; 3:00 PM MST = 22:00 UTC same day.
export const SCHEDULE: { heading: string; lede: string; days: ScheduleDay[] } = {
  heading: "Schedule of Events",
  lede: "March 19, 20, and 21, 2027. Lake Havasu Rodeo Arena, Lake Havasu City, Arizona. Gates open two hours before each performance.",
  days: [
    {
      date: "2027-03-19",
      label: "Friday, March 19",
      items: [
        {
          time: "5:00 PM",
          event: "Gates Open",
        },
        {
          time: "7:00 PM",
          event: "PRCA Rodeo Performance",
          description:
            "Lake Havasu Stampede, Friday night performance. Bareback, saddle bronc, bull riding, tie-down roping, team roping, steer wrestling, and barrel racing.",
          startIso: "2027-03-20T02:00:00Z",
          endIso: "2027-03-20T05:00:00Z",
          ticketsUrl: PERFORMANCES.friday,
        },
      ],
    },
    {
      date: "2027-03-20",
      label: "Saturday, March 20",
      items: [
        {
          time: "5:00 PM",
          event: "Gates Open",
        },
        {
          time: "7:00 PM",
          event: "PRCA Rodeo Performance",
          description:
            "Lake Havasu Stampede, Saturday night performance.",
          startIso: "2027-03-21T02:00:00Z",
          endIso: "2027-03-21T05:00:00Z",
          ticketsUrl: PERFORMANCES.saturday,
        },
      ],
    },
    {
      date: "2027-03-21",
      label: "Sunday, March 21",
      items: [
        {
          time: "1:00 PM",
          event: "Gates Open",
        },
        {
          time: "3:00 PM",
          event: "PRCA Rodeo Performance",
          description:
            "Lake Havasu Stampede, Sunday matinee performance.",
          startIso: "2027-03-21T22:00:00Z",
          endIso: "2027-03-22T01:00:00Z",
          ticketsUrl: PERFORMANCES.sunday,
        },
      ],
    },
  ],
};
```

- [ ] **Step 4: Create `src/content/faqs.ts`** (edit copy freely; do not include mutton-busting references)

```ts
import type { FaqItem } from "@/lib/types";

export const FAQS: { heading: string; lede: string; items: FaqItem[] } = {
  heading: "Frequently Asked Questions",
  lede: "Answers to the questions we hear most often.",
  items: [
    {
      question: "When is the Lake Havasu Stampede?",
      answer:
        "Friday March 19, Saturday March 20, and Sunday March 21, 2027. Friday and Saturday performances begin at 7:00 PM. Sunday begins at 3:00 PM.",
    },
    {
      question: "What time do gates open?",
      answer: "Gates open two hours before each performance.",
    },
    {
      question: "Where can I buy tickets?",
      answer:
        "Tickets are sold through our ticketing partner SeatMaxx. Each performance has its own ticket link on the schedule page.",
    },
    {
      question: "Is the rodeo PRCA-sanctioned?",
      answer:
        "Yes. The Lake Havasu Stampede is sanctioned by the Professional Rodeo Cowboys Association. Barrel racing is sanctioned by the WPRA.",
    },
    {
      question: "Can I bring a cooler or outside food?",
      answer:
        "Outside food, drinks, and coolers are not permitted. Food trucks and a beverage booth are on-site.",
    },
    {
      question: "Is there ADA-accessible seating?",
      answer:
        "Yes. Please contact event staff on arrival for assistance locating accessible viewing.",
    },
    {
      question: "Are pets allowed?",
      answer: "Pets are not permitted. Service animals are welcome.",
    },
  ],
};
```

- [ ] **Step 5: Create `src/content/sponsors.ts`**

```ts
import type { Sponsor } from "@/lib/types";

export const SPONSORS: { heading: string; lede: string; items: Sponsor[] } = {
  heading: "Our Sponsors",
  lede: "The partners who make the Lake Havasu Stampede possible.",
  items: [
    // Fill in real sponsor entries; shape:
    // { name: "Example Co", tier: "Gold", url: "https://example.com", logo: "/images/sponsors/example.png" }
  ],
};
```

- [ ] **Step 6: Create `src/content/news.ts`**

```ts
import type { NewsPost } from "@/lib/types";

export const NEWS: NewsPost[] = [
  // Starts empty; add posts as announcements happen.
];
```

- [ ] **Step 7: Create `src/content/press-kit.ts`**

```ts
export const PRESS_KIT = {
  heading: "Press Kit",
  lede: "Media-ready facts, boilerplate, and imagery for the Lake Havasu Stampede.",
  boilerplate:
    "The Lake Havasu Stampede is a Professional Rodeo Cowboys Association (PRCA) sanctioned rodeo held annually in Lake Havasu City, Arizona. The 2027 event runs March 19, 20, and 21. Friday and Saturday performances begin at 7:00 PM. Sunday begins at 3:00 PM. All seven standard PRCA events are on the card.",
  short:
    "Lake Havasu Stampede is a PRCA-sanctioned rodeo in Lake Havasu City, Arizona on March 19-21, 2027. Three performances featuring bareback, saddle bronc, bull riding, barrel racing, and roping.",
  oneLine:
    "PRCA professional rodeo in Lake Havasu City, Arizona · March 19-21, 2027.",
};
```

- [ ] **Step 8: Create `src/content/about.ts`**

```ts
import type { GalleryImage } from "@/lib/types";

export const ABOUT = {
  heading: "About the Stampede",
  lede: "Professional rodeo on the Havasu dirt, every March.",
  story: {
    heading: "What We Ride For",
    paragraphs: [
      "The Lake Havasu Stampede brings PRCA professional rodeo to Lake Havasu City, Arizona. Three nights of bareback, saddle bronc, bull riding, barrel racing, tie-down roping, team roping, and steer wrestling.",
      "The Stampede is produced by a community of volunteers, stock contractors, sponsors, and local businesses who believe Lake Havasu deserves a weekend of pro rodeo every spring.",
    ],
  },
  image: {
    src: "/images/home/hero.webp",
    alt: "Saddle bronc action at the Lake Havasu Stampede",
    credit: "",
  } satisfies Partial<GalleryImage>,
};
```

- [ ] **Step 9: Create `src/content/contact.ts`**

```ts
export const CONTACT = {
  heading: "Contact",
  lede: "Questions about tickets, vendors, sponsors, or media? We will get back to you.",
  formHeading: "Send a Message",
  successMessage: "Thanks. Your message is in and we will reply shortly.",
  errorMessage: "Something went wrong. Please try again or email us directly.",
};
```

- [ ] **Step 10: Create `src/content/event-info.ts`**

```ts
export const EVENT_INFO = {
  heading: "Event Info",
  lede: "Everything you need to know before you ride into Lake Havasu City for the Stampede.",
  sections: {
    gates: {
      heading: "Gates and Times",
      body: [
        "Gates open two hours before each performance.",
        "Friday March 19: gates 5:00 PM, rodeo 7:00 PM.",
        "Saturday March 20: gates 5:00 PM, rodeo 7:00 PM.",
        "Sunday March 21: gates 1:00 PM, rodeo 3:00 PM.",
      ],
    },
    policies: {
      heading: "Policies",
      items: [
        ["Outside food and drinks", "Not permitted. Food trucks and a beverage booth are on-site."],
        ["Coolers", "Not permitted."],
        ["Pets", "Not permitted. Service animals welcome."],
        ["Re-entry", "Hand stamp required at the gate."],
        ["ADA accessibility", "Accessible viewing available. Ask staff on arrival."],
      ] as [string, string][],
    },
    vendors: {
      heading: "Vendors",
      body: [
        "Interested in a vendor booth at the 2027 Stampede? Reach out through the contact form and select Vendor Inquiry.",
      ],
    },
    rv: {
      heading: "RV Camping",
      body: [
        "RV camping information for the 2027 Stampede weekend will be posted here as it is finalized. For current questions, contact us.",
      ],
    },
    sponsors: {
      heading: "Sponsors",
      body: [
        "The Stampede runs on community sponsorship. Local businesses interested in sponsoring the 2027 event should contact us for the sponsorship deck.",
      ],
    },
  },
};
```

- [ ] **Step 11: Verify content imports compile**

Run:
```bash
npx tsc --noEmit 2>&1 | grep "src/content" | head -20
```

Expected: no errors in `src/content/*` files.

- [ ] **Step 12: Commit**

```bash
git add src/content/
git commit -m "feat(content): add typed content for site, home, schedule, faqs, sponsors, news, press-kit, about, contact, event-info

Schedule carries 2027 ground truth: Fri/Sat 7 PM, Sun 3 PM, gates two
hours prior, no mutton busting. Each performance ScheduleItem includes
its SeatMaxx ticketsUrl from PERFORMANCES."
```

---

## Phase 3: Primitives and Layout

### Task 6: Port primitives - Container, Section, Reveal, PageHeader

**Files:**
- Create: `src/components/container.tsx`
- Create: `src/components/section.tsx`
- Create: `src/components/reveal.tsx`
- Create: `src/components/page-header.tsx`

**Interfaces:**
- Consumes: `@/lib/utils` (cn), `framer-motion`
- Produces:
  - `<Container className? children />`
  - `<Section tone? variant? className? children />` where `tone` is `"default" | "muted" | "primary"` and `variant` is `"fade-up" | "fade-left" | "fade-right" | "scale" | "none"`
  - `<Reveal stagger? delay? className? children />`
  - `<PageHeader heading lede? eyebrow? />`

- [ ] **Step 1: Copy Container verbatim**

Copy `C:\Users\braxt\Projects\wickenburgrodeo-main\src\components\container.tsx` → `C:\Users\braxt\Projects\havasu-main\src\components\container.tsx` (no changes).

- [ ] **Step 2: Copy Section verbatim**

Copy `C:\Users\braxt\Projects\wickenburgrodeo-main\src\components\section.tsx` → `C:\Users\braxt\Projects\havasu-main\src\components\section.tsx` (no changes).

- [ ] **Step 3: Copy Reveal verbatim**

Copy `C:\Users\braxt\Projects\wickenburgrodeo-main\src\components\reveal.tsx` → `C:\Users\braxt\Projects\havasu-main\src\components\reveal.tsx` (no changes).

- [ ] **Step 4: Copy PageHeader verbatim**

Copy `C:\Users\braxt\Projects\wickenburgrodeo-main\src\components\page-header.tsx` → `C:\Users\braxt\Projects\havasu-main\src\components\page-header.tsx` (no changes needed; it references `Container` by relative path).

- [ ] **Step 5: Compile check**

Run:
```bash
npx tsc --noEmit 2>&1 | grep -E "src/components/(container|section|reveal|page-header)" | head -10
```

Expected: no errors in these files.

- [ ] **Step 6: Commit**

```bash
git add src/components/container.tsx src/components/section.tsx src/components/reveal.tsx src/components/page-header.tsx
git commit -m "feat(primitives): add Container, Section, Reveal, PageHeader

Ported from Wickenburg unchanged. Section supports tone (default/muted/
primary) and variant (fade-up/fade-left/fade-right/scale/none). PageHeader
uses the --primary ink token so Havasu's palette flows through."
```

---

### Task 7: Build Header, Footer, StickyTicketBar + wire into root layout

**Files:**
- Create: `src/components/header.tsx`
- Create: `src/components/footer.tsx`
- Create: `src/components/sticky-ticket-bar.tsx`
- Modify: `src/app/layout.tsx` (add Header + Footer + StickyTicketBar)
- Add image: `public/images/logo/lhs-logo.webp` (from user's provided logo)

**Interfaces:**
- Consumes: `@/content/site` (SITE, NAV), `@/lib/config` (TICKETS_URL), `@/components/ui/{button,sheet}`, `lucide-react`, `framer-motion`
- Produces: fixed Header with scroll-aware chrome, Footer with contact/address/socials, StickyTicketBar that pins a Tickets CTA on mobile below the scroll fold.

- [ ] **Step 1: Place the logo asset**

Convert the user's AVIF logo to WebP and copy to `public/images/logo/lhs-logo.webp`. If the AVIF cannot be converted on this machine, place the Wix-rendered JPEG from `C:\Users\braxt\Downloads\LHS-LOGO1-wix.jpg` as a fallback. A 1x copy is adequate for now:

```bash
mkdir -p /c/Users/braxt/Projects/havasu-main/public/images/logo
cp /c/Users/braxt/Downloads/LHS-LOGO1-wix.jpg /c/Users/braxt/Projects/havasu-main/public/images/logo/lhs-logo.jpg
```

If the webp version becomes available later, swap the extension in `header.tsx`.

- [ ] **Step 2: Create `src/components/header.tsx`**

Port Wickenburg's `src/components/header.tsx` with these two changes:
1. Replace both `src="/images/source/legends-of-the-west-logo.webp"` lines with `src="/images/logo/lhs-logo.jpg"`.
2. Adjust the scrolled background color from `rgba(253, 248, 241, 0.95)` to `rgba(245, 238, 223, 0.95)` to match the Havasu cream (`#f5eedf`).
3. Nothing else changes.

Final file:

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NAV, SITE } from "@/content/site";

const SCROLL_THRESHOLD = 40;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      animate={{
        backgroundColor: scrolled ? "rgba(245, 238, 223, 0.95)" : "rgba(245, 238, 223, 0)",
        borderColor: scrolled ? "var(--border)" : "rgba(217, 207, 185, 0)",
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="fixed top-0 inset-x-0 z-50 backdrop-blur border-b"
    >
      <motion.div
        animate={{ paddingTop: scrolled ? 8 : 20, paddingBottom: scrolled ? 8 : 20 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="mx-auto max-w-7xl flex items-center justify-between px-4"
      >
        <Link href="/" className="flex items-center gap-3">
          <motion.div
            animate={{ width: scrolled ? 48 : 96, height: scrolled ? 60 : 120 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <Image
              src="/images/logo/lhs-logo.jpg"
              alt={SITE.name}
              fill
              priority
              sizes="120px"
              className="object-contain"
            />
          </motion.div>
          <span className="sr-only">{SITE.name}</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-display tracking-wide text-sm uppercase hover:text-accent transition-colors ${
                scrolled ? "text-foreground" : "text-primary-foreground drop-shadow"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className={`lg:hidden ${scrolled ? "" : "text-primary-foreground"}`}
                aria-label="Open menu"
              />
            }
          >
            <Menu className="h-6 w-6" />
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetHeader>
              <SheetTitle className="sr-only">{SITE.shortName}</SheetTitle>
              <div className="relative mx-auto h-24 w-40">
                <Image
                  src="/images/logo/lhs-logo.jpg"
                  alt={SITE.name}
                  fill
                  sizes="160px"
                  className="object-contain"
                />
              </div>
            </SheetHeader>
            <nav className="flex flex-col gap-4 mt-6 px-4">
              {NAV.map((item) => (
                <SheetClose
                  key={item.href}
                  render={<Link href={item.href} />}
                  className="font-display tracking-wide text-lg uppercase hover:text-accent transition-colors text-left"
                >
                  {item.label}
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </motion.div>
    </motion.header>
  );
}
```

- [ ] **Step 3: Create `src/components/footer.tsx`**

Port Wickenburg's `src/components/footer.tsx` with these changes:
1. Replace the `PLAN_VISIT`, `RODEO_FOR_FANS`, and `REFERENCE` arrays with simpler Havasu-appropriate link groups (we do not have the Wickenburg SEO guide pages).
2. Remove the Instagram/Facebook duplication pattern - keep only Facebook SVG and Instagram label if desired, or use a simple text link.
3. Keep the structure.

```tsx
import Link from "next/link";
import { NAV, SITE } from "@/content/site";

function Facebook({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function Instagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
    </svg>
  );
}

const PLAN_VISIT = [
  { href: "/schedule", label: "Schedule" },
  { href: "/event-info", label: "Event Info" },
  { href: "/faqs", label: "FAQs" },
];

const ABOUT_LINKS = [
  { href: "/about", label: "About the Stampede" },
  { href: "/news", label: "News" },
  { href: "/press-kit", label: "Press Kit" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl tracking-wide uppercase">{SITE.shortName}</p>
          <p className="mt-2 text-sm opacity-80">{SITE.eventDates}</p>
          <p className="mt-1 text-sm opacity-80">{SITE.location}</p>
          <address className="not-italic mt-4 text-sm opacity-80">
            {SITE.venue.name}
            <br />
            {SITE.venue.address}
            <br />
            {SITE.venue.city}, {SITE.venue.state} {SITE.venue.zip}
          </address>
          <div className="flex gap-4 mt-6">
            <Link href={SITE.social.facebook} aria-label="Facebook" className="hover:text-accent">
              <Facebook className="h-5 w-5" />
            </Link>
            <Link href={SITE.social.instagram} aria-label="Instagram" className="hover:text-accent">
              <Instagram className="h-5 w-5" />
            </Link>
          </div>
          <p className="mt-4 text-sm">
            <a href={`mailto:${SITE.email}`} className="hover:text-accent">
              {SITE.email}
            </a>
          </p>
        </div>

        <div>
          <p className="font-display text-sm uppercase tracking-wide opacity-80">Plan Your Visit</p>
          <ul className="mt-3 space-y-2 text-sm">
            {PLAN_VISIT.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm uppercase tracking-wide opacity-80">The Stampede</p>
          <ul className="mt-3 space-y-2 text-sm">
            {ABOUT_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/20">
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-wrap gap-4 justify-between text-xs opacity-80">
          <p>© 2027 {SITE.name}. All rights reserved.</p>
          <p>
            <a href="/sitemap.xml" className="hover:text-accent">Sitemap</a>
            {" · "}
            <a href="/llms.txt" className="hover:text-accent">llms.txt</a>
            {" · "}
            <a href="/robots.txt" className="hover:text-accent">robots.txt</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Create `src/components/sticky-ticket-bar.tsx`**

```tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { TICKETS_URL } from "@/lib/config";

const APPEAR_AFTER = 400;

export default function StickyTicketBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > APPEAR_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`lg:hidden fixed bottom-0 inset-x-0 z-40 bg-accent text-accent-foreground transition-transform ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <Link
        href={TICKETS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="block px-4 py-3 text-center font-display uppercase tracking-widest text-sm"
      >
        Get Tickets
      </Link>
    </div>
  );
}
```

- [ ] **Step 5: Wire Header, Footer, StickyTicketBar into `src/app/layout.tsx`**

Modify the layout to import and render them:

```tsx
// Add imports:
import Header from "@/components/header";
import Footer from "@/components/footer";
import StickyTicketBar from "@/components/sticky-ticket-bar";

// In <body>:
<body className="min-h-full flex flex-col">
  <Header />
  {children}
  <Footer />
  <StickyTicketBar />
</body>
```

- [ ] **Step 6: Boot the dev server and verify header + footer render**

Run:
```bash
npm run dev -- -p 3003 &
sleep 5
curl -s http://localhost:3003 | grep -E "(Lake Havasu Stampede|Get Tickets|Schedule)" | head -5
kill %1
```

Expected: markup contains Header nav items and Footer content. Visually open `http://localhost:3003` in a browser and confirm the header pins to top, logo displays, and footer rides at the bottom.

- [ ] **Step 7: Commit**

```bash
git add src/components/header.tsx src/components/footer.tsx src/components/sticky-ticket-bar.tsx src/app/layout.tsx public/images/logo/
git commit -m "feat(layout): add Header, Footer, StickyTicketBar wired to layout

Scroll-aware Header shrinks on scroll, swaps text color for light-over-hero
vs cream-over-body. Mobile uses Sheet slide-in. Footer carries venue address,
socials, email, and link groups. StickyTicketBar appears below 400px scroll
on mobile."
```

---

## Phase 4: Home Page

### Task 8: Port Hero component (animated wave title)

**Files:**
- Create: `src/components/hero.tsx`

**Interfaces:**
- Consumes: `framer-motion`, `next/image`, `next/link`, `@/components/ui/button`
- Produces: `<Hero eyebrow? title subtitle? cta? backgroundImage brandImage? />`

Copy `C:\Users\braxt\Projects\wickenburgrodeo-main\src\components\hero.tsx` to `C:\Users\braxt\Projects\havasu-main\src\components\hero.tsx` with these edits:
1. The `--primary` and `--accent` CSS vars now resolve to Havasu's ink and rodeo-red, so no class changes needed.
2. The "Find My Tickets" link currently points to `/contact#find-tickets` - keep as-is (Havasu's contact page will host the SeatMaxx order-lookup iframe at the same anchor).

- [ ] **Step 1: Copy file verbatim** (CSS tokens do the recoloring):

```bash
cp /c/Users/braxt/Projects/wickenburgrodeo-main/src/components/hero.tsx /c/Users/braxt/Projects/havasu-main/src/components/hero.tsx
```

- [ ] **Step 2: Verify compile**

```bash
npx tsc --noEmit 2>&1 | grep "src/components/hero" | head -5
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/hero.tsx
git commit -m "feat(hero): add animated-wave Hero component

Ported from Wickenburg unchanged. Letter-by-letter wave on the display
title, Ken-Burns pan on the background image, framed CTA plus Find My
Tickets secondary link anchored to /contact#find-tickets."
```

---

### Task 9: Build TicketCards (three Fri/Sat/Sun performance cards)

**Files:**
- Create: `src/components/ticket-cards.tsx`

**Interfaces:**
- Consumes: `@/components/section`, `@/components/container`, `@/lib/config` (PERFORMANCES), `framer-motion`, `next/image`, `@/content/home`
- Produces: `<TicketCards tone? />` - a three-card grid, one card per performance, each linking to its SeatMaxx deep link.

Based on Wickenburg's `src/components/ticket-cards.tsx` but widened to three cards:

```tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { PERFORMANCES } from "@/lib/config";
import { HOME } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;

const grid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 48, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: EASE },
  },
};

type Card = {
  day: string;
  date: string;
  body: string;
  cta: string;
  href: string;
  image: { src: string; alt: string };
};

function fallbackImage(i: number) {
  const img = HOME.gallery.images[i];
  return img
    ? { src: img.src, alt: img.alt }
    : { src: "/images/home/hero.webp", alt: "Lake Havasu Stampede arena action" };
}

const CARDS: Card[] = [
  {
    day: "Friday",
    date: "March 19",
    body: "Gates 5 PM · Rodeo 7 PM",
    cta: "Buy Friday Tickets",
    href: PERFORMANCES.friday,
    image: fallbackImage(0),
  },
  {
    day: "Saturday",
    date: "March 20",
    body: "Gates 5 PM · Rodeo 7 PM",
    cta: "Buy Saturday Tickets",
    href: PERFORMANCES.saturday,
    image: fallbackImage(1),
  },
  {
    day: "Sunday",
    date: "March 21",
    body: "Gates 1 PM · Rodeo 3 PM",
    cta: "Buy Sunday Tickets",
    href: PERFORMANCES.sunday,
    image: fallbackImage(2),
  },
];

export function TicketCards({ tone }: { tone?: "default" | "muted" | "primary" } = {}) {
  return (
    <Section tone={tone}>
      <Container>
        <div className="max-w-3xl mb-12 text-center mx-auto">
          <p className="font-display uppercase tracking-[0.3em] text-sm text-accent">
            March 19-21, 2027 · Lake Havasu City, AZ
          </p>
          <h2 className="mt-3 font-display text-4xl md:text-6xl tracking-wide uppercase">
            Pick Your Night
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Three performances of PRCA action. Grab a single night or ride the whole weekend.
          </p>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={grid}
          className="grid gap-6 md:grid-cols-3"
        >
          {CARDS.map((c) => (
            <motion.a
              key={c.date}
              variants={cardVariant}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-xl aspect-[4/5] bg-primary text-primary-foreground shadow-lg hover:shadow-2xl transition-shadow focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <Image
                src={c.image.src}
                alt={c.image.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

              <div className="absolute top-5 left-5 z-10">
                <span className="inline-flex items-center rounded-full bg-accent/95 px-3 py-1 text-xs font-display uppercase tracking-widest text-accent-foreground">
                  PRCA Sanctioned
                </span>
              </div>

              <div className="relative z-10 flex h-full flex-col justify-end p-8">
                <p className="font-display uppercase tracking-widest text-sm opacity-90">
                  {c.day}
                </p>
                <p className="mt-1 font-display text-5xl md:text-6xl tracking-wide uppercase leading-[0.9]">
                  {c.date}
                </p>
                <p className="mt-4 text-base md:text-lg text-primary-foreground/90">
                  {c.body}
                </p>
                <span className="mt-6 inline-flex w-fit items-center rounded-md bg-accent px-6 py-3 text-accent-foreground font-display uppercase tracking-wide text-sm md:text-base shadow-md group-hover:bg-accent/90 group-hover:translate-y-[-2px] transition">
                  {c.cta}
                  <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">
                    &rarr;
                  </span>
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>
        <p className="mt-8 text-center text-sm md:text-base text-muted-foreground">
          Already have tickets?{" "}
          <Link
            href="/contact#find-tickets"
            className="font-display uppercase tracking-wide text-accent underline-offset-4 hover:underline"
          >
            Find My Tickets &rarr;
          </Link>
        </p>
      </Container>
    </Section>
  );
}
```

- [ ] **Step 1: Create the file above.**

- [ ] **Step 2: Compile check**

```bash
npx tsc --noEmit 2>&1 | grep "src/components/ticket-cards" | head -5
```

- [ ] **Step 3: Commit**

```bash
git add src/components/ticket-cards.tsx
git commit -m "feat(home): add TicketCards with Fri/Sat/Sun SeatMaxx deep links

Three performance cards, each linking to the matching PERFORMANCES.* URL.
Falls back to hero image when gallery images are empty."
```

---

### Task 10: Port GalleryCarousel + Lightbox

**Files:**
- Create: `src/components/gallery-carousel.tsx`
- Create: `src/components/lightbox.tsx`

**Interfaces:**
- Consumes: `@/components/ui/{button,dialog}`, `@/lib/types` (GalleryImage), `framer-motion`, `lucide-react`
- Produces: `<GalleryCarousel images />`, `<Lightbox images index open onOpenChange onNavigate />`

- [ ] **Step 1: Copy both files from Wickenburg verbatim**

```bash
cp /c/Users/braxt/Projects/wickenburgrodeo-main/src/components/gallery-carousel.tsx /c/Users/braxt/Projects/havasu-main/src/components/gallery-carousel.tsx
cp /c/Users/braxt/Projects/wickenburgrodeo-main/src/components/lightbox.tsx /c/Users/braxt/Projects/havasu-main/src/components/lightbox.tsx
```

- [ ] **Step 2: Compile check**

```bash
npx tsc --noEmit 2>&1 | grep -E "gallery-carousel|lightbox" | head -5
```

- [ ] **Step 3: Commit**

```bash
git add src/components/gallery-carousel.tsx src/components/lightbox.tsx
git commit -m "feat(gallery): port GalleryCarousel and Lightbox

Auto-advancing scroll-snap carousel with pause-on-hover, framer-motion
entry stagger, and a Dialog-based lightbox with arrow-key navigation."
```

---

### Task 11: Build HomeSchema (Event × 3 + Org + WebSite + Place + FAQPage) and compose the home page

**Files:**
- Create: `src/components/home-schema.tsx`
- Create: `src/app/page.tsx`

**Interfaces:**
- Consumes: `@/content/site`, `@/content/faqs`, `@/lib/config`, `@/content/home`, Hero, TicketCards, GalleryCarousel, Section, Container, Reveal
- Produces: the rendered home page at `/`.

- [ ] **Step 1: Create `src/components/home-schema.tsx`**

```tsx
import { SITE } from "@/content/site";
import { SITE_URL, TICKETS_URL, PERFORMANCES } from "@/lib/config";
import { FAQS } from "@/content/faqs";
import { HOME } from "@/content/home";

export function HomeSchema() {
  const eventImages = HOME.gallery.images.slice(0, 3).map((i) => i.src);
  const perfBase = {
    "@type": "Event" as const,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@id": `${SITE_URL}/#venue` },
    organizer: { "@id": `${SITE_URL}/#organization` },
    image: eventImages,
  };

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE.name,
        alternateName: ["Lake Havasu Stampede", "Havasu Stampede", "LHS Rodeo"],
        url: SITE_URL,
        logo: `${SITE_URL}/images/logo/lhs-logo.jpg`,
        email: SITE.email,
        sameAs: [SITE.social.facebook, SITE.social.instagram],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE.name,
        description: `PRCA-sanctioned rodeo in Lake Havasu City, Arizona on ${SITE.eventDates}.`,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": ["Place", "TouristAttraction"],
        "@id": `${SITE_URL}/#venue`,
        name: SITE.venue.name,
        url: `${SITE_URL}/event-info`,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.venue.address,
          addressLocality: SITE.venue.city,
          addressRegion: SITE.venue.state,
          postalCode: SITE.venue.zip,
          addressCountry: "US",
        },
      },
      {
        ...perfBase,
        "@id": `${SITE_URL}/#event-fri`,
        name: `${SITE.name} - Friday`,
        startDate: "2027-03-19T19:00:00-07:00",
        endDate: "2027-03-19T22:00:00-07:00",
        description: `${SITE.name} Friday night performance.`,
        url: SITE_URL,
        offers: {
          "@type": "Offer",
          url: PERFORMANCES.friday,
          availability: "https://schema.org/InStock",
          priceCurrency: "USD",
        },
      },
      {
        ...perfBase,
        "@id": `${SITE_URL}/#event-sat`,
        name: `${SITE.name} - Saturday`,
        startDate: "2027-03-20T19:00:00-07:00",
        endDate: "2027-03-20T22:00:00-07:00",
        description: `${SITE.name} Saturday night performance.`,
        url: SITE_URL,
        offers: {
          "@type": "Offer",
          url: PERFORMANCES.saturday,
          availability: "https://schema.org/InStock",
          priceCurrency: "USD",
        },
      },
      {
        ...perfBase,
        "@id": `${SITE_URL}/#event-sun`,
        name: `${SITE.name} - Sunday`,
        startDate: "2027-03-21T15:00:00-07:00",
        endDate: "2027-03-21T18:00:00-07:00",
        description: `${SITE.name} Sunday matinee performance.`,
        url: SITE_URL,
        offers: {
          "@type": "Offer",
          url: PERFORMANCES.sunday,
          availability: "https://schema.org/InStock",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.items.slice(0, 5).map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
```

- [ ] **Step 2: Create `src/app/page.tsx`**

```tsx
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { TicketCards } from "@/components/ticket-cards";
import { GalleryCarousel } from "@/components/gallery-carousel";
import { HomeSchema } from "@/components/home-schema";
import { HOME } from "@/content/home";

export default function HomePage() {
  return (
    <main className="flex-1">
      <HomeSchema />
      <Hero
        eyebrow="Lake Havasu Stampede"
        title={HOME.hero.title}
        subtitle={HOME.hero.subtitle}
        cta={HOME.hero.cta}
        backgroundImage={HOME.hero.backgroundImage}
      />

      <Section variant="none">
        <Container>
          <div className="grid gap-10 lg:gap-16 md:grid-cols-2 items-center">
            <Reveal className="space-y-6" stagger={0.12}>
              <h2 className="font-display text-4xl md:text-5xl tracking-wide uppercase">
                {HOME.intro.heading}
              </h2>
              {HOME.intro.body.map((p, i) => (
                <p key={i} className="text-lg leading-relaxed">
                  {p}
                </p>
              ))}
              <div>
                <Button
                  render={<Link href="/schedule" />}
                  nativeButton={false}
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-display tracking-widest uppercase px-6 py-6 text-base"
                >
                  See the Schedule
                  <span aria-hidden="true" className="ml-2">&rarr;</span>
                </Button>
              </div>
            </Reveal>
            <figure>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-muted shadow-sm">
                <Image
                  src={HOME.gallery.images[0]?.src ?? "/images/home/hero.webp"}
                  alt={HOME.gallery.images[0]?.alt ?? "Lake Havasu Stampede"}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              {HOME.gallery.images[0]?.credit && (
                <figcaption className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">
                  Photo by {HOME.gallery.images[0].credit}
                </figcaption>
              )}
            </figure>
          </div>
        </Container>
      </Section>

      <TicketCards tone="muted" />

      <Section tone="muted">
        <Container>
          <div className="max-w-3xl mb-10">
            <h2 className="font-display text-4xl md:text-5xl tracking-wide uppercase">
              {HOME.gallery.heading}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              {HOME.gallery.lede}
            </p>
          </div>
          {HOME.gallery.images.length > 0 && (
            <GalleryCarousel images={HOME.gallery.images} />
          )}
        </Container>
      </Section>
    </main>
  );
}
```

Note: this home page is intentionally shorter than Wickenburg's. Later tasks (14-20) build the other routes. If you want highlight cards (PRCA Sanctioned / Family Friendly / Western Heritage style), copy them from Wickenburg's `page.tsx` lines 65-97 and add a `HOME.highlights` entry in `src/content/home.ts`. Skipping for v1.

- [ ] **Step 3: Boot dev server and verify home renders**

Run:
```bash
npm run dev -- -p 3003 &
sleep 5
curl -s http://localhost:3003 | grep -E "March 19|Lake Havasu|Buy Friday Tickets|PRCA" | head -10
kill %1
```

Expected: hero copy, intro heading, all three ticket CTAs, and FAQ items referenced in page markup.

- [ ] **Step 4: Validate JSON-LD**

Visit `http://localhost:3003` in a browser, open DevTools, and confirm the `<script type="application/ld+json">` block parses. Paste the JSON into https://validator.schema.org/ (manual) and confirm no errors.

- [ ] **Step 5: Commit**

```bash
git add src/components/home-schema.tsx src/app/page.tsx
git commit -m "feat(home): compose home page with Hero, TicketCards, Gallery, and JSON-LD

Three Event schema entries (Fri/Sat/Sun) with matching SeatMaxx offers.url,
Organization, WebSite, Place, and FAQPage (first 5 FAQs). Home sections:
Hero, intro two-column, TicketCards, Gallery. Countdown and SocialWall
intentionally omitted."
```

---

## Phase 5: Subroutes

### Task 12: Build `/schedule` + ScheduleDayCard + AddToCalendar

**Files:**
- Create: `src/components/schedule-day.tsx`
- Create: `src/components/add-to-calendar.tsx`
- Create: `src/components/directions-button.tsx`
- Create: `src/app/schedule/page.tsx`

**Interfaces:**
- Consumes: `@/content/schedule`, `@/content/site`, `@/lib/calendar`, `@/components/ui/button`, `@/components/{page-header,section,container}`, `framer-motion`, `lucide-react`
- Produces: `/schedule` route rendering the three days with per-performance ticket links and weekend-level AddToCalendar.

- [ ] **Step 1: Copy AddToCalendar verbatim**

```bash
cp /c/Users/braxt/Projects/wickenburgrodeo-main/src/components/add-to-calendar.tsx /c/Users/braxt/Projects/havasu-main/src/components/add-to-calendar.tsx
```

- [ ] **Step 2: Create `src/components/directions-button.tsx`**

```tsx
"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/content/site";

function mapsUrl() {
  const q = encodeURIComponent(
    `${SITE.venue.name}, ${SITE.venue.address}, ${SITE.venue.city}, ${SITE.venue.state} ${SITE.venue.zip}`
  );
  return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
}

export function DirectionsButton({ label = "Directions" }: { label?: string }) {
  return (
    <Button
      render={<Link href={mapsUrl()} target="_blank" rel="noopener noreferrer" />}
      nativeButton={false}
      variant="outline"
      size="lg"
    >
      <MapPin className="h-4 w-4" />
      {label}
    </Button>
  );
}
```

- [ ] **Step 3: Create `src/components/schedule-day.tsx`**

Port Wickenburg's `src/components/schedule-day.tsx` with these edits:
1. The calendar event title changes from "Legends of the West" to "Lake Havasu Stampede".
2. The description default changes from "Legends of the West PRCA Rodeo" to "Lake Havasu Stampede PRCA Rodeo".
3. Each `ScheduleItem` may now carry its own `ticketsUrl` - render a "Tickets" button beside the item time when present.

```tsx
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ScheduleDay } from "@/lib/types";
import { AddToCalendar } from "@/components/add-to-calendar";

const EASE = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const row = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: EASE } },
};

const headingVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export function ScheduleDayCard({ day }: { day: ScheduleDay }) {
  const perf = day.items.find((i) => i.startIso && i.endIso);
  const calendarEvent =
    perf?.startIso && perf?.endIso
      ? {
          title: `${perf.event} - Lake Havasu Stampede`,
          description: perf.description ?? "Lake Havasu Stampede PRCA Rodeo",
          location: perf.location,
          startIso: perf.startIso,
          endIso: perf.endIso,
        }
      : null;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={container}
    >
      <motion.div
        variants={headingVariant}
        className="flex flex-wrap items-center justify-between gap-4"
      >
        <h2 className="font-display text-3xl md:text-4xl uppercase tracking-wide">
          {day.label}
        </h2>
        {calendarEvent && <AddToCalendar event={calendarEvent} />}
      </motion.div>
      <ul className="mt-6 divide-y divide-border">
        {day.items.map((item, i) => (
          <motion.li
            key={i}
            variants={row}
            className="py-4 flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6"
          >
            <span className="font-display text-xl text-accent md:w-32">
              {item.time}
            </span>
            <div className="flex-1">
              <p className="text-lg font-medium">{item.event}</p>
              {item.location && (
                <p className="text-sm text-muted-foreground">{item.location}</p>
              )}
            </div>
            {item.ticketsUrl && (
              <Link
                href={item.ticketsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-md bg-accent px-4 py-2 text-accent-foreground font-display uppercase tracking-wide text-sm"
              >
                Tickets
                <span aria-hidden="true" className="ml-2">&rarr;</span>
              </Link>
            )}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
```

- [ ] **Step 4: Create `src/app/schedule/page.tsx`**

```tsx
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { ScheduleDayCard } from "@/components/schedule-day";
import { AddToCalendar } from "@/components/add-to-calendar";
import { DirectionsButton } from "@/components/directions-button";
import { SCHEDULE } from "@/content/schedule";

export const metadata = { title: `${SCHEDULE.heading} | Lake Havasu Stampede` };

export default function SchedulePage() {
  const firstPerf = SCHEDULE.days[0].items.find((i) => i.startIso && i.endIso);
  const lastPerf = [...SCHEDULE.days[SCHEDULE.days.length - 1].items]
    .reverse()
    .find((i) => i.startIso && i.endIso);
  const weekendEvent =
    firstPerf?.startIso && lastPerf?.endIso
      ? {
          title: "Lake Havasu Stampede Weekend",
          description:
            "Three performances of PRCA rodeo in Lake Havasu City, Arizona. March 19, 20, and 21, 2027.",
          location: firstPerf.location,
          startIso: firstPerf.startIso,
          endIso: lastPerf.endIso,
        }
      : null;

  return (
    <main className="flex-1">
      <PageHeader heading={SCHEDULE.heading} lede={SCHEDULE.lede} />
      <Section variant="fade-up">
        <Container>
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {weekendEvent && (
              <AddToCalendar event={weekendEvent} label="Add Stampede Weekend to Calendar" />
            )}
            <DirectionsButton />
          </div>
          <div className="grid gap-16 md:gap-20">
            {SCHEDULE.days.map((day) => (
              <ScheduleDayCard key={day.date} day={day} />
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
```

- [ ] **Step 5: Verify route renders**

```bash
npm run dev -- -p 3003 &
sleep 5
curl -s http://localhost:3003/schedule | grep -E "Friday, March 19|Saturday, March 20|Sunday, March 21|Tickets" | head -10
kill %1
```

- [ ] **Step 6: Commit**

```bash
git add src/components/schedule-day.tsx src/components/add-to-calendar.tsx src/components/directions-button.tsx src/app/schedule/
git commit -m "feat(schedule): add /schedule with ScheduleDayCard and AddToCalendar

Three-day listing with per-performance tickets buttons linking to the
matching SeatMaxx URL. Weekend-level AddToCalendar at the top covers
Fri 7 PM through Sun 6 PM. DirectionsButton opens Google Maps."
```

---

### Task 13: Build `/event-info`

**Files:**
- Create: `src/app/event-info/page.tsx`

**Interfaces:**
- Consumes: `@/content/event-info`, `@/components/{page-header,section,container,reveal}`
- Produces: `/event-info` with gates, policies, vendors, RV, sponsors sections (anchored IDs `#vendors`, `#rv`, `#sponsors`).

```tsx
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { EVENT_INFO } from "@/content/event-info";
import { SITE } from "@/content/site";
import { SITE_URL } from "@/lib/config";

const TITLE = `Event Info | ${SITE.shortName}`;
const DESC = `Gates, policies, vendors, RV camping, and sponsorships for the ${SITE.name} on ${SITE.eventDates}.`;

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE_URL}/event-info` },
};

export default function EventInfoPage() {
  const S = EVENT_INFO.sections;
  return (
    <main className="flex-1">
      <PageHeader heading={EVENT_INFO.heading} lede={EVENT_INFO.lede} />

      <Section variant="fade-up">
        <Container>
          <Reveal className="max-w-3xl mx-auto space-y-6" stagger={0.1}>
            <h2 className="font-display text-3xl uppercase tracking-wide">{S.gates.heading}</h2>
            {S.gates.body.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed">{p}</p>
            ))}
          </Reveal>
        </Container>
      </Section>

      <Section tone="muted" variant="fade-up">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-3xl uppercase tracking-wide">{S.policies.heading}</h2>
            <dl className="mt-6 divide-y divide-border">
              {S.policies.items.map(([term, value]) => (
                <div key={term} className="py-4 grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2">
                  <dt className="font-display uppercase tracking-wide text-sm text-muted-foreground">{term}</dt>
                  <dd className="text-base">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </Section>

      <Section id="vendors" variant="fade-up">
        <Container>
          <Reveal className="max-w-3xl mx-auto space-y-6" stagger={0.1}>
            <h2 className="font-display text-3xl uppercase tracking-wide">{S.vendors.heading}</h2>
            {S.vendors.body.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed">{p}</p>
            ))}
          </Reveal>
        </Container>
      </Section>

      <Section id="rv" tone="muted" variant="fade-up">
        <Container>
          <Reveal className="max-w-3xl mx-auto space-y-6" stagger={0.1}>
            <h2 className="font-display text-3xl uppercase tracking-wide">{S.rv.heading}</h2>
            {S.rv.body.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed">{p}</p>
            ))}
          </Reveal>
        </Container>
      </Section>

      <Section id="sponsors" variant="fade-up">
        <Container>
          <Reveal className="max-w-3xl mx-auto space-y-6" stagger={0.1}>
            <h2 className="font-display text-3xl uppercase tracking-wide">{S.sponsors.heading}</h2>
            {S.sponsors.body.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed">{p}</p>
            ))}
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}
```

Note: `<Section>` must accept an `id` prop. Wickenburg's Section does not. If that's the case, extend `src/components/section.tsx` to accept and pass through `id`:

```tsx
export function Section({
  tone = "default",
  variant = "fade-up",
  className,
  id,
  children,
}: {
  tone?: Tone;
  variant?: Variant;
  className?: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("py-16 md:py-24", toneClass[tone], className)}>
      ...
    </section>
  );
}
```

- [ ] **Step 1: Extend `src/components/section.tsx`** to accept `id` prop (add the three lines shown above).

- [ ] **Step 2: Create `src/app/event-info/page.tsx`** with the code above.

- [ ] **Step 3: Verify renders**

```bash
curl -s http://localhost:3003/event-info | grep -E "Gates and Times|Policies|Vendors|RV Camping|Sponsors" | head -10
```

- [ ] **Step 4: Commit**

```bash
git add src/app/event-info/ src/components/section.tsx
git commit -m "feat(event-info): add /event-info with gates, policies, vendors, RV, sponsors

Section primitive extended to accept id prop so vendors/rv/sponsors anchors
work for footer and home deep-links."
```

---

### Task 14: Build `/about`

**Files:**
- Create: `src/app/about/page.tsx`

**Interfaces:**
- Consumes: `@/content/about`, `@/components/{page-header,section,container,reveal}`
- Produces: `/about` page.

Port Wickenburg's `src/app/about/page.tsx` verbatim; the `ABOUT` content object has the same shape.

- [ ] **Step 1: Copy file**

```bash
cp /c/Users/braxt/Projects/wickenburgrodeo-main/src/app/about/page.tsx /c/Users/braxt/Projects/havasu-main/src/app/about/page.tsx
```

- [ ] **Step 2: Replace the title suffix** in that file: change `| Legends of the West` to `| Lake Havasu Stampede`.

- [ ] **Step 3: Verify renders**

```bash
curl -s http://localhost:3003/about | grep -E "About the Stampede|What We Ride For" | head -5
```

- [ ] **Step 4: Commit**

```bash
git add src/app/about/
git commit -m "feat(about): add /about

Ported from Wickenburg; ABOUT content provides heading, lede, story
paragraphs, and feature image with credit."
```

---

### Task 15: Build `/contact` with ContactForm + order-lookup iframe + bottom FAQ

**Files:**
- Create: `src/components/contact-form.tsx`
- Create: `src/components/__tests__/contact-form.test.tsx`
- Create: `src/app/contact/page.tsx`

**Interfaces:**
- Consumes: `@/content/contact`, `@/content/site`, `@/content/faqs`, `@/lib/config` (FORMSPREE_FORM_ID, ORDER_LOOKUP_EMBED), `@/components/{ui/*,page-header,section,container,reveal,faq-accordion,directions-button}`
- Produces: `/contact` with contact form (top), SeatMaxx order-lookup iframe (middle, anchor `#find-tickets`), FAQ accordion (bottom).

- [ ] **Step 1: Copy ContactForm from Wickenburg**

```bash
cp /c/Users/braxt/Projects/wickenburgrodeo-main/src/components/contact-form.tsx /c/Users/braxt/Projects/havasu-main/src/components/contact-form.tsx
```

Change the `FORMSPREE_FORM_ID` import if needed (both repos use the same name).

- [ ] **Step 2: Copy Wickenburg's existing contact-form test**

```bash
mkdir -p /c/Users/braxt/Projects/havasu-main/src/components/__tests__
cp /c/Users/braxt/Projects/wickenburgrodeo-main/src/components/__tests__/contact-form.test.tsx /c/Users/braxt/Projects/havasu-main/src/components/__tests__/contact-form.test.tsx
```

- [ ] **Step 3: Create `src/app/contact/page.tsx`**

Port Wickenburg's `src/app/contact/page.tsx` with two key edits:
1. Change the SeatMaxx iframe `src` to `ORDER_LOOKUP_EMBED` (imported from `@/lib/config`).
2. Change the title suffix from `Legends of the West` to `Lake Havasu Stampede`.

```tsx
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { ContactForm } from "@/components/contact-form";
import { FaqAccordion } from "@/components/faq-accordion";
import { Reveal } from "@/components/reveal";
import { DirectionsButton } from "@/components/directions-button";
import { CONTACT } from "@/content/contact";
import { FAQS } from "@/content/faqs";
import { SITE } from "@/content/site";
import { ORDER_LOOKUP_EMBED } from "@/lib/config";

export const metadata = { title: `${CONTACT.heading} | Lake Havasu Stampede` };

export default function ContactPage() {
  return (
    <main className="flex-1">
      <PageHeader heading={CONTACT.heading} lede={CONTACT.lede} />
      <Section variant="none">
        <Container>
          <div className="grid gap-12 md:grid-cols-2">
            <Reveal stagger={0.1}>
              <h2 className="font-display text-2xl uppercase tracking-wide">Reach Us</h2>
              <address className="not-italic mt-4 text-base leading-relaxed">
                {SITE.venue.name}
                <br />
                {SITE.venue.address}
                <br />
                {SITE.venue.city}, {SITE.venue.state} {SITE.venue.zip}
              </address>
              <div className="mt-4">
                <DirectionsButton />
              </div>
              <p className="mt-4">
                <a href={`mailto:${SITE.email}`} className="underline">
                  {SITE.email}
                </a>
              </p>
            </Reveal>
            <Reveal stagger={0.1}>
              <h2 className="font-display text-2xl uppercase tracking-wide">
                {CONTACT.formHeading}
              </h2>
              <div className="mt-4">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="muted" variant="fade-up">
        <Container>
          <div id="find-tickets" className="scroll-mt-28 max-w-3xl mx-auto text-center">
            <h2 className="font-display text-4xl md:text-5xl tracking-wide uppercase">
              Find Your Tickets
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Look up an order from our ticketing partner, SeatMaxx.
            </p>
            <div className="mt-10 mx-auto max-w-2xl rounded-lg overflow-hidden bg-card shadow-sm">
              <iframe
                src={ORDER_LOOKUP_EMBED}
                title="Find your tickets"
                className="block w-full border-0"
                height={520}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section variant="fade-up">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-display text-4xl md:text-5xl tracking-wide uppercase">
                {FAQS.heading}
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">{FAQS.lede}</p>
            </div>
            <FaqAccordion items={FAQS.items} />
            <p className="mt-8 text-center text-muted-foreground">
              For additional questions, please{" "}
              <a href={`mailto:${SITE.email}`} className="underline">
                contact us
              </a>
              .
            </p>
          </div>
        </Container>
      </Section>
    </main>
  );
}
```

- [ ] **Step 4: Also create FaqAccordion first (dependency of /contact)**

```bash
cp /c/Users/braxt/Projects/wickenburgrodeo-main/src/components/faq-accordion.tsx /c/Users/braxt/Projects/havasu-main/src/components/faq-accordion.tsx
cp /c/Users/braxt/Projects/wickenburgrodeo-main/src/components/__tests__/faq-accordion.test.tsx /c/Users/braxt/Projects/havasu-main/src/components/__tests__/faq-accordion.test.tsx
```

- [ ] **Step 5: Run tests**

```bash
npx vitest run src/components/__tests__/
```

Expected: contact-form and faq-accordion tests pass.

- [ ] **Step 6: Verify contact page renders and iframe loads**

```bash
curl -s http://localhost:3003/contact | grep -E "Find Your Tickets|Send a Message|seatmaxx" | head -5
```

- [ ] **Step 7: Commit**

```bash
git add src/components/contact-form.tsx src/components/faq-accordion.tsx src/components/__tests__/ src/app/contact/
git commit -m "feat(contact): add /contact with form, SeatMaxx order-lookup, and FAQ

Form posts to Formspree (FORM_ID placeholder until live). Order-lookup
iframe uses ORDER_LOOKUP_EMBED from lib/config at #find-tickets anchor.
FAQ accordion repeats the shared FAQS content at the bottom."
```

---

### Task 16: Build `/faqs`

**Files:**
- Create: `src/app/faqs/page.tsx`

**Interfaces:**
- Consumes: `@/content/faqs`, `@/components/{page-header,section,container,reveal,faq-accordion}`

Port Wickenburg's `src/app/faqs/page.tsx` with the title suffix swap.

```tsx
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { FaqAccordion } from "@/components/faq-accordion";
import { Reveal } from "@/components/reveal";
import { FAQS } from "@/content/faqs";

export const metadata = { title: `${FAQS.heading} | Lake Havasu Stampede` };

export default function FaqsPage() {
  return (
    <main className="flex-1">
      <PageHeader heading={FAQS.heading} lede={FAQS.lede} />
      <Section variant="fade-up">
        <Container>
          <Reveal className="max-w-3xl mx-auto" stagger={0}>
            <FaqAccordion items={FAQS.items} />
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}
```

- [ ] **Step 1: Create file.**
- [ ] **Step 2: Verify renders.**
- [ ] **Step 3: Commit.**

```bash
git add src/app/faqs/
git commit -m "feat(faqs): add /faqs page using shared FAQ accordion"
```

---

### Task 17: Build `/news` list + `/news/[slug]`

**Files:**
- Create: `src/app/news/page.tsx`
- Create: `src/app/news/[slug]/page.tsx`

**Interfaces:**
- Consumes: `@/content/news`, `@/content/site`, `@/lib/config` (SITE_URL), `@/components/{page-header,section,container}`
- Produces: `/news` list (sorted desc) + dynamic `/news/<slug>` pages with `generateStaticParams`.

- [ ] **Step 1: Create `src/app/news/page.tsx`** - port Wickenburg's version, swap title suffix and `shortName` references:

```tsx
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { NEWS } from "@/content/news";
import { SITE } from "@/content/site";
import { SITE_URL } from "@/lib/config";

const TITLE = `News and Updates | ${SITE.shortName}`;
const DESC = `Latest news, ticket releases, and updates for the ${SITE.name} on ${SITE.eventDates}.`;

export function generateMetadata() {
  return {
    title: TITLE,
    description: DESC,
    alternates: { canonical: `${SITE_URL}/news` },
    openGraph: { title: TITLE, description: DESC, url: `${SITE_URL}/news`, type: "website" },
    twitter: { card: "summary_large_image", title: TITLE, description: DESC },
  };
}

export default function Page() {
  const sorted = [...NEWS].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <main className="flex-1">
      <PageHeader
        heading="News and Updates"
        lede={`Ticket releases, lineup announcements, and event updates for ${SITE.eventDates}.`}
      />
      <Section>
        <Container>
          <div className="mx-auto max-w-3xl space-y-10">
            {sorted.length === 0 ? (
              <p className="text-lg text-muted-foreground text-center">
                No news yet. Check back soon for ticket releases and announcements.
              </p>
            ) : (
              sorted.map((post) => (
                <article key={post.slug} className="border-b border-border pb-10 last:border-0">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">
                    {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                  </p>
                  <h2 className="mt-2 font-display text-3xl md:text-4xl uppercase tracking-wide">
                    <Link href={`/news/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed">{post.excerpt}</p>
                  <Link
                    href={`/news/${post.slug}`}
                    className="mt-4 inline-block font-display uppercase tracking-wide text-sm underline hover:no-underline"
                  >
                    Read More
                  </Link>
                </article>
              ))
            )}
          </div>
        </Container>
      </Section>
    </main>
  );
}
```

- [ ] **Step 2: Create `src/app/news/[slug]/page.tsx`**

```tsx
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { NEWS } from "@/content/news";
import { SITE_URL } from "@/lib/config";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return NEWS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: Params }) {
  const post = NEWS.find((p) => p.slug === params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${SITE_URL}/news/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/news/${post.slug}`,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default function NewsPost({ params }: { params: Params }) {
  const post = NEWS.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <main className="flex-1">
      <PageHeader heading={post.title} eyebrow={new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} />
      <Section>
        <Container>
          <article className="mx-auto max-w-3xl">
            <div className="prose prose-lg max-w-none">
              {post.body.split("\n\n").map((para, i) => (
                <p key={i} className="text-lg leading-relaxed">{para}</p>
              ))}
            </div>
            <div className="mt-12">
              <Link href="/news" className="font-display uppercase tracking-wide text-sm underline hover:no-underline">
                &larr; All News
              </Link>
            </div>
          </article>
        </Container>
      </Section>
    </main>
  );
}
```

- [ ] **Step 3: Verify both routes resolve**

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3003/news
```

Expected: 200. No slug tests needed until a post exists.

- [ ] **Step 4: Commit**

```bash
git add src/app/news/
git commit -m "feat(news): add /news list and /news/[slug] dynamic route

Empty-state message when NEWS array is empty. generateStaticParams keeps
all posts statically rendered at build time."
```

---

### Task 18: Build `/press-kit`

**Files:**
- Create: `src/app/press-kit/page.tsx`

**Interfaces:**
- Consumes: `@/content/press-kit`, `@/content/site`, `@/lib/config`, `@/components/{page-header,section,container,reveal}`

```tsx
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { PRESS_KIT } from "@/content/press-kit";
import { SITE } from "@/content/site";
import { SITE_URL, TICKETS_URL } from "@/lib/config";

const TITLE = `Press Kit | ${SITE.shortName}`;
const DESC = `Media press kit for the ${SITE.name} - event boilerplate, key facts, and contact info.`;

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE_URL}/press-kit` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE_URL}/press-kit`, type: "article" },
};

export default function Page() {
  return (
    <main className="flex-1">
      <PageHeader heading={PRESS_KIT.heading} lede={PRESS_KIT.lede} />
      <Section variant="fade-up">
        <Container>
          <Reveal className="max-w-3xl mx-auto space-y-10" stagger={0.1}>
            <section>
              <h2 className="font-display text-3xl uppercase tracking-wide">Event Boilerplate</h2>
              <p className="mt-4 text-lg leading-relaxed italic border-l-4 border-primary pl-4">
                {PRESS_KIT.boilerplate}
              </p>
            </section>

            <section>
              <h2 className="font-display text-3xl uppercase tracking-wide">Short Description</h2>
              <p className="mt-4 text-lg leading-relaxed">{PRESS_KIT.short}</p>
            </section>

            <section>
              <h2 className="font-display text-3xl uppercase tracking-wide">One-Line</h2>
              <p className="mt-4 text-lg leading-relaxed">{PRESS_KIT.oneLine}</p>
            </section>

            <section>
              <h2 className="font-display text-3xl uppercase tracking-wide">Key Facts</h2>
              <dl className="mt-6 divide-y divide-border">
                {[
                  ["Event", SITE.name],
                  ["Dates", SITE.eventDates],
                  ["Venue", `${SITE.venue.name}, ${SITE.venue.address}, ${SITE.venue.city}, ${SITE.venue.state} ${SITE.venue.zip}`],
                  ["Sanctioning Body", "PRCA (barrel racing WPRA)"],
                  ["Friday / Saturday", "Gates 5 PM, Rodeo 7 PM"],
                  ["Sunday", "Gates 1 PM, Rodeo 3 PM"],
                  ["Tickets", "SeatMaxx"],
                  ["Website", SITE_URL],
                  ["Media Contact", SITE.email],
                ].map(([term, value]) => (
                  <div key={term} className="py-4 grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2">
                    <dt className="font-display uppercase tracking-wide text-sm text-muted-foreground">{term}</dt>
                    <dd className="text-base">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-sm">
                Tickets: <a href={TICKETS_URL} className="underline hover:no-underline">{TICKETS_URL}</a>
              </p>
            </section>

            <section>
              <h2 className="font-display text-3xl uppercase tracking-wide">Media Access</h2>
              <p className="mt-4 text-lg leading-relaxed">
                For media credentials, interviews, or behind-the-chutes access during the March 19-21 performances, email{" "}
                <a href={`mailto:${SITE.email}`} className="underline hover:no-underline">{SITE.email}</a>.
                Requests received at least 48 hours before the event are strongly preferred.
              </p>
            </section>

            <p className="pt-6 border-t border-border text-sm text-muted-foreground">
              Related: <Link href="/event-info" className="underline hover:no-underline">Event Info</Link>, <Link href="/schedule" className="underline hover:no-underline">Schedule</Link>, <Link href="/about" className="underline hover:no-underline">About</Link>.
            </p>
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}
```

- [ ] **Step 1: Create file.**
- [ ] **Step 2: Verify renders.**
- [ ] **Step 3: Commit.**

```bash
git add src/app/press-kit/
git commit -m "feat(press-kit): add /press-kit with boilerplate, facts, and media contact"
```

---

## Phase 6: SEO Finalization

### Task 19: Robots, Sitemap, Opengraph Image, llms.txt, Favicon

**Files:**
- Create: `src/app/robots.ts`
- Create: `src/app/sitemap.ts`
- Create: `src/app/opengraph-image.tsx`
- Create: `src/app/llms.txt/route.ts`
- Create: `public/favicon.ico` (regenerated from LHS logo)
- Create: `public/og/hero.webp` (hero image copy for OG)

**Interfaces:**
- Consumes: `@/lib/config`, `@/content/{site,news}`
- Produces: `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/llms.txt`, `/favicon.ico`.

- [ ] **Step 1: Create `src/app/robots.ts`**

```ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
```

- [ ] **Step 2: Create `src/app/sitemap.ts`**

```ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { NEWS } from "@/content/news";

const CORE_ROUTES = [
  "",
  "/about",
  "/schedule",
  "/event-info",
  "/faqs",
  "/contact",
  "/press-kit",
  "/news",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const core = CORE_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  const news = NEWS.map((p) => ({
    url: `${SITE_URL}/news/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  return [...core, ...news];
}
```

- [ ] **Step 3: Create `src/app/opengraph-image.tsx`**

```tsx
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE } from "@/content/site";

export const alt = `${SITE.name} - ${SITE.eventDates} in ${SITE.location}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const heroBuffer = await readFile(join(process.cwd(), "public/og/hero.webp"));
  const heroDataUri = `data:image/webp;base64,${heroBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", backgroundColor: "#0e0e0e" }}>
        <img
          src={heroDataUri}
          width={1200}
          height={630}
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.65) 55%, rgba(14,14,14,0.95) 100%)",
          }}
        />
        <div style={{ position: "absolute", top: 40, left: 60, display: "flex", alignItems: "center" }}>
          <div style={{ fontSize: 22, color: "#b12a24", letterSpacing: 8, fontWeight: 700, textTransform: "uppercase" }}>
            PRCA Sanctioned
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 70, left: 60, right: 60, display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, color: "#b12a24", letterSpacing: 10, fontWeight: 700, textTransform: "uppercase" }}>
            March 19-21, 2027 · Lake Havasu City, AZ
          </div>
          <div
            style={{
              fontSize: 110,
              color: "#f5eedf",
              fontWeight: 900,
              lineHeight: 1,
              marginTop: 18,
              textTransform: "uppercase",
              letterSpacing: 2,
            }}
          >
            Lake Havasu Stampede
          </div>
          <div style={{ fontSize: 36, color: "#f5eedf", marginTop: 18, opacity: 0.92 }}>
            PRCA Rodeo
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
```

Place the OG hero image: copy an arena shot from `public/images/` to `public/og/hero.webp` (or `.jpg` and update extension). If none exists yet, use the logo JPG as a placeholder:

```bash
mkdir -p /c/Users/braxt/Projects/havasu-main/public/og
cp /c/Users/braxt/Projects/havasu-main/public/images/logo/lhs-logo.jpg /c/Users/braxt/Projects/havasu-main/public/og/hero.webp
```

(Next.js reads by bytes, not extension, so this is acceptable short-term; swap in a real hero image before public launch.)

- [ ] **Step 4: Create `src/app/llms.txt/route.ts`**

```ts
import { SITE } from "@/content/site";
import { SITE_URL, TICKETS_URL, PERFORMANCES } from "@/lib/config";
import { NEWS } from "@/content/news";

const CORE_PAGES = [
  { title: "Home", path: "/", note: "Main event site." },
  { title: "Schedule", path: "/schedule", note: "Three-performance schedule for March 19-21, 2027." },
  { title: "Event Info", path: "/event-info", note: "Gates, policies, vendors, RV, sponsors." },
  { title: "Tickets (SeatMaxx)", path: "/schedule", note: "Per-performance tickets via SeatMaxx." },
  { title: "FAQs", path: "/faqs", note: "Visitor FAQs." },
  { title: "About", path: "/about", note: "About the Lake Havasu Stampede." },
  { title: "Press Kit", path: "/press-kit", note: "Boilerplate, key facts, media contact." },
  { title: "Contact", path: "/contact", note: "Contact form and SeatMaxx order lookup." },
  { title: "News", path: "/news", note: "Event news and announcements." },
];

export function GET() {
  const lines: string[] = [];
  lines.push(`# ${SITE.name}`);
  lines.push("");
  lines.push(
    `> PRCA-sanctioned professional rodeo in Lake Havasu City, Arizona on ${SITE.eventDates}. Three performances: Friday 7 PM, Saturday 7 PM, Sunday 3 PM. Gates two hours before. Official tickets via SeatMaxx.`
  );
  lines.push("");
  lines.push(`Website: ${SITE_URL}`);
  lines.push(`Email: ${SITE.email}`);
  lines.push(`Instagram: ${SITE.social.instagram}`);
  lines.push(`Facebook: ${SITE.social.facebook}`);
  lines.push("");

  lines.push("## Core Pages");
  for (const p of CORE_PAGES) {
    lines.push(`- [${p.title}](${SITE_URL}${p.path}): ${p.note}`);
  }
  lines.push("");

  lines.push("## Ticket Links");
  lines.push(`- Friday Mar 19 · 7 PM: ${PERFORMANCES.friday}`);
  lines.push(`- Saturday Mar 20 · 7 PM: ${PERFORMANCES.saturday}`);
  lines.push(`- Sunday Mar 21 · 3 PM: ${PERFORMANCES.sunday}`);
  lines.push(`- All performances: ${TICKETS_URL}`);
  lines.push("");

  if (NEWS.length > 0) {
    lines.push("## News and Updates (newest first)");
    const sorted = [...NEWS].sort((a, b) => b.date.localeCompare(a.date));
    for (const n of sorted) {
      lines.push(`- [${n.title}](${SITE_URL}/news/${n.slug}) - ${n.date}: ${n.excerpt}`);
    }
    lines.push("");
  }

  lines.push("## Key Facts");
  lines.push(`- Event: ${SITE.name}`);
  lines.push(`- Dates: ${SITE.eventDates} (Friday, Saturday, Sunday)`);
  lines.push(`- Friday / Saturday: gates 5 PM MST, rodeo 7 PM MST`);
  lines.push(`- Sunday: gates 1 PM MST, rodeo 3 PM MST`);
  lines.push(`- Venue: ${SITE.venue.name}, ${SITE.venue.city}, ${SITE.venue.state}`);
  lines.push(`- Sanctioning body: PRCA (barrel racing WPRA)`);
  lines.push(`- Official ticket seller: SeatMaxx`);
  lines.push("");

  const body = lines.join("\n");
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
```

- [ ] **Step 5: Regenerate favicon from logo**

Delete the existing `public/favicon.ico` (if present) and regenerate from the logo. A fast path: use ImageMagick / an online favicon generator and place the result at `public/favicon.ico`. If no tool is available on the machine, document in the commit message that the favicon still needs regeneration from the logo.

If favicon.ico already exists from prior work, keep it for now; the logo-derived favicon can land in a follow-up commit.

- [ ] **Step 6: Boot server and verify all SEO endpoints**

```bash
npm run dev -- -p 3003 &
sleep 5
curl -s http://localhost:3003/robots.txt | head -5
curl -s http://localhost:3003/sitemap.xml | head -10
curl -s http://localhost:3003/llms.txt | head -20
curl -s -o /dev/null -w "og: %{http_code}\n" http://localhost:3003/opengraph-image
kill %1
```

Expected:
- robots.txt lists sitemap URL
- sitemap.xml includes the 8 core routes
- llms.txt starts with `# Lake Havasu Stampede` and lists the three performance URLs
- opengraph-image returns 200

- [ ] **Step 7: Commit**

```bash
git add src/app/robots.ts src/app/sitemap.ts src/app/opengraph-image.tsx src/app/llms.txt/ public/og/
git commit -m "feat(seo): add robots, sitemap, opengraph-image, and llms.txt

Sitemap covers the eight core routes plus any news posts. OG image uses
the Havasu ink/red/cream palette. llms.txt publishes the three per-perf
ticket URLs plus the general SeatMaxx link for AI retrievers."
```

---

## Self-Review Done

The following spec requirements each map to one or more tasks above:

- **Rename branch, remove Sanity** → Task 1
- **Palette + typography** → Task 3
- **Primitives (Container, Section, Reveal, PageHeader)** → Task 6
- **Layout (Header, Footer, StickyTicketBar)** → Task 7
- **Hero with wave title** → Task 8
- **TicketCards Fri/Sat/Sun** → Task 9
- **Gallery + Lightbox** → Task 10
- **JSON-LD (Event × 3, Org, WebSite, Place, FAQPage)** → Task 11
- **Home page composition** → Task 11
- **/schedule + AddToCalendar + per-performance tickets buttons** → Task 12
- **/event-info (absorbs vendor/rv/sponsors)** → Task 13
- **/about** → Task 14
- **/contact + ContactForm + SeatMaxx order-lookup iframe** → Task 15
- **/faqs** → Task 16
- **/news + /news/[slug]** → Task 17
- **/press-kit** → Task 18
- **Robots, sitemap, OG image, llms.txt, favicon** → Task 19
- **Site URL canonical** → Tasks 3, 4, 11, 17, 18, 19
- **Schedule ground truth (Fri/Sat 7 PM, Sun 3 PM, no mutton busting)** → Task 5
- **No em-dashes** → Global Constraint, enforced per-task during ports
- **feat/dev branch** → Task 1

No gaps.

**Type consistency check:** `CalendarEvent`, `ScheduleItem.ticketsUrl`, `PERFORMANCES.friday|saturday|sunday`, `SITE.venue.*`, `HOME.gallery.images`, `NEWS[].slug|date|title|excerpt|body` are consistent across all tasks that reference them.

---

Plan complete and saved to `docs/superpowers/plans/2026-12-12-havasu-wickenburg-port.md`. Two execution options:

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration.

**2. Inline Execution** - Execute tasks in this session using executing-plans, batch execution with checkpoints.

Which approach?
