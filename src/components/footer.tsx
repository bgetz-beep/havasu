import Image from "next/image";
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
  { href: "/sponsors", label: "Sponsors" },
  { href: "/news", label: "News" },
  { href: "/press-kit", label: "Press Kit" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 grid gap-6 md:gap-10 md:grid-cols-4">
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
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-wrap gap-4 justify-between items-center text-xs opacity-80">
          <p>© 2027 {SITE.name}. All rights reserved.</p>
          <p>
            <a href="/sitemap.xml" className="hover:text-accent">Sitemap</a>
            {" · "}
            <a href="/llms.txt" className="hover:text-accent">llms.txt</a>
            {" · "}
            <a href="/robots.txt" className="hover:text-accent">robots.txt</a>
          </p>
          <p className="inline-flex items-center gap-2">
            <span className="opacity-70">Powered by</span>
            <span className="inline-flex items-center rounded bg-white px-2 py-1">
              <Image
                src="/images/logo/seatmaxx.png"
                alt="SeatMaxx"
                width={720}
                height={144}
                className="h-4 w-auto"
              />
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
