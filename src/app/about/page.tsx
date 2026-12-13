import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { ABOUT } from "@/content/about";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us · Lake Havasu Stampede",
  description:
    "The Lake Havasu Stampede brings top PRCA Cowboys and Cowgirls to Lake Havasu, Arizona to compete in all seven major rodeo events. Learn about the Stampede, the PRCA sanctioning, and the community behind the event.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="flex-1">
      <PageHeader heading={ABOUT.heading} lede={ABOUT.lede || undefined} />
      <Section variant="none">
        <Container>
          <div className="grid gap-12 md:grid-cols-2 items-start">
            <Reveal className="space-y-6" stagger={0.1}>
              {ABOUT.story.heading && (
                <h2 className="font-display text-3xl uppercase tracking-wide">
                  {ABOUT.story.heading}
                </h2>
              )}
              {ABOUT.story.paragraphs.map((p, i) => (
                <p key={i} className="text-lg leading-relaxed">
                  {p}
                </p>
              ))}
            </Reveal>
            <Reveal stagger={0}>
              <figure>
                <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={ABOUT.image.src}
                    alt={ABOUT.image.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                {ABOUT.image.credit && (
                  <figcaption className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">
                    Photo by {ABOUT.image.credit}
                  </figcaption>
                )}
              </figure>
            </Reveal>
          </div>
        </Container>
      </Section>
    </main>
  );
}
