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
