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
