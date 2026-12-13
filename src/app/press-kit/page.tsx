import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { PRESS_KIT } from "@/content/press-kit";
import { SITE } from "@/content/site";
import { SITE_URL, TICKETS_URL } from "@/lib/config";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Press Kit · Lake Havasu Stampede",
  description:
    "Media press kit for the Lake Havasu Stampede PRCA Rodeo: event boilerplate, short and one-line descriptions, key facts, and media contact.",
  path: "/press-kit",
  type: "article",
});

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
