import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { ContactForm } from "@/components/contact-form";
import { FaqAccordion } from "@/components/faq-accordion";
import { Reveal } from "@/components/reveal";
import { DirectionsButton } from "@/components/directions-button";
import type { Metadata } from "next";
import { CONTACT } from "@/content/contact";
import { FAQS } from "@/content/faqs";
import { SITE } from "@/content/site";
import { ORDER_LOOKUP_EMBED } from "@/lib/config";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact · Lake Havasu Stampede",
  description:
    "Reach the Lake Havasu Stampede team for ticket questions, vendor inquiries, sponsorships, and media. Includes the official SeatMaxx order-lookup tool for ticket holders and directions to the Lake Havasu Rodeo Grounds.",
  path: "/contact",
});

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
                className="block w-full border-0 min-h-[480px] sm:min-h-[520px] h-[70vh] max-h-[640px]"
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
