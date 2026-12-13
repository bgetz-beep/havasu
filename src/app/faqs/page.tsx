import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { FaqAccordion } from "@/components/faq-accordion";
import { Reveal } from "@/components/reveal";
import { FAQS } from "@/content/faqs";

export const metadata = { title: `${FAQS.heading} | Lake Havasu Stampede` };

export default function FaqsPage() {
  return (
    <main className="flex-1">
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
