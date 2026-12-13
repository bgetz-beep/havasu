import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { FaqAccordion } from "@/components/faq-accordion";
import { Reveal } from "@/components/reveal";
import { FAQS } from "@/content/faqs";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/config";

export const metadata: Metadata = buildPageMetadata({
  title: "FAQs · Lake Havasu Stampede",
  description:
    "Frequently asked questions about the Lake Havasu Stampede: dates, performance times, gates, tickets, outside food policy, pets, ADA accessibility, and more.",
  path: "/faqs",
});

function FaqsSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/faqs#faq`,
    mainEntity: FAQS.items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function FaqsPage() {
  return (
    <main className="flex-1">
      <FaqsSchema />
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
