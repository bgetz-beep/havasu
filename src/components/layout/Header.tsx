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
