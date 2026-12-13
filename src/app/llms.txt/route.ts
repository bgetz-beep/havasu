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
