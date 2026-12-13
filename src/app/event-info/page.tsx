import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import type { Metadata } from "next";
import { EVENT_INFO } from "@/content/event-info";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Event Info · Lake Havasu Stampede 2027",
  description:
    "Everything you need to know for the 2027 Lake Havasu Stampede: gates and performance times, bag and cooler policies, vendor booth terms and pricing, RV passes, and sponsorship opportunities.",
  path: "/event-info",
});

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
            {S.vendors.intro.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed">{p}</p>
            ))}
            <ul className="mt-2 space-y-3 list-disc pl-6 text-base leading-relaxed">
              {S.vendors.requirements.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
            <p className="pt-2 text-base leading-relaxed">
              To apply, contact {S.vendors.apply.contactName} at{" "}
              <a
                href={`mailto:${S.vendors.apply.email}?subject=Vendor%20Inquiry%20-%20Lake%20Havasu%20Stampede`}
                className="underline hover:no-underline"
              >
                {S.vendors.apply.email}
              </a>
              .
            </p>
            <a
              href={`mailto:${S.vendors.apply.email}?subject=Vendor%20Inquiry%20-%20Lake%20Havasu%20Stampede`}
              className="inline-flex items-center rounded-md bg-accent px-6 py-3 text-accent-foreground font-display uppercase tracking-wide text-sm shadow-md hover:bg-accent/90 transition"
            >
              {S.vendors.apply.label}
              <span aria-hidden="true" className="ml-2">&rarr;</span>
            </a>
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
            <a
              href={S.rv.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md bg-accent px-6 py-3 text-accent-foreground font-display uppercase tracking-wide text-sm shadow-md hover:bg-accent/90 transition"
            >
              {S.rv.cta.label}
              <span aria-hidden="true" className="ml-2">&rarr;</span>
            </a>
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
            <a
              href={`mailto:${S.sponsors.cta.email}?subject=Sponsorship%20Inquiry%20-%20Lake%20Havasu%20Stampede`}
              className="inline-flex items-center rounded-md bg-accent px-6 py-3 text-accent-foreground font-display uppercase tracking-wide text-sm shadow-md hover:bg-accent/90 transition"
            >
              {S.sponsors.cta.label}
              <span aria-hidden="true" className="ml-2">&rarr;</span>
            </a>
          </Reveal>
        </Container>
      </Section>
    </main>
  );
}
