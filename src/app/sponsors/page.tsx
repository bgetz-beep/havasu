import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { SponsorsGrid } from "@/components/sponsors-grid";
import { SPONSORS } from "@/content/sponsors";
import { SITE } from "@/content/site";
import { SITE_URL } from "@/lib/config";

const TITLE = `Sponsors | ${SITE.shortName}`;
const DESC = `The partners who make the ${SITE.name} possible.`;

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: `${SITE_URL}/sponsors` },
  openGraph: { title: TITLE, description: DESC, url: `${SITE_URL}/sponsors`, type: "website" },
};

export default function SponsorsPage() {
  return (
    <main className="flex-1">
      <PageHeader heading={SPONSORS.heading} lede={SPONSORS.lede} />
      <Section variant="fade-up">
        <Container>
          <SponsorsGrid items={SPONSORS.items} />
          <p className="mt-12 text-center text-sm text-muted-foreground">
            Interested in sponsoring the 2027 Stampede?{" "}
            <a
              href="mailto:info@havasustampede.com?subject=Sponsorship%20Inquiry%20-%20Lake%20Havasu%20Stampede"
              className="font-display uppercase tracking-wide text-accent underline-offset-4 hover:underline"
            >
              Email us
            </a>
            {" "}for the current sponsorship deck.
          </p>
        </Container>
      </Section>
    </main>
  );
}
