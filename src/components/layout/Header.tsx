import Link from "next/link";
import { NAV_ITEMS } from "@/lib/nav";
import { ExternalLink } from "@/components/primitives/ExternalLink";
import { MobileMenu } from "./MobileMenu";
import { getSiteData } from "@/lib/data";

export async function Header() {
  const { links } = await getSiteData();
  const internalNav = NAV_ITEMS.filter((item) => !item.external);
  return (
    <header className="border-b-2 border-charcoal bg-cream sticky top-0 z-40">
      <div className="flex items-center justify-between px-4 lg:px-8 py-4">
        <Link href="/" className="font-display text-2xl tracking-wide">
          Havasu Stampede
        </Link>
        <nav className="hidden lg:flex items-center gap-6">
          {internalNav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-body underline-offset-4 hover:underline"
            >
              {item.label}
            </Link>
          ))}
          <ExternalLink
            href={links.ticketsUrl}
            className="bg-terracotta text-cream px-4 py-2 text-sm font-body font-semibold hover:bg-ochre transition-colors"
          >
            Buy Tickets
          </ExternalLink>
        </nav>
        <div className="lg:hidden flex items-center gap-3">
          <ExternalLink
            href={links.ticketsUrl}
            className="bg-terracotta text-cream px-3 py-2 text-xs font-body font-semibold"
          >
            Tickets
          </ExternalLink>
          <MobileMenu ticketsUrl={links.ticketsUrl} />
        </div>
      </div>
    </header>
  );
}
