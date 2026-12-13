import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/hero";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { TicketCards } from "@/components/ticket-cards";
import { BeyondTickets } from "@/components/beyond-tickets";
import { GalleryCarousel } from "@/components/gallery-carousel";
import { HomeSchema } from "@/components/home-schema";
import { HOME } from "@/content/home";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Lake Havasu Stampede · PRCA Rodeo · March 19-21, 2027",
  description:
    "Three nights of PRCA professional rodeo on the Havasu dirt. Friday March 19, Saturday March 20, Sunday March 21, 2027 at the Lake Havasu Rodeo Grounds. Bull riding, bareback, saddle bronc, barrel racing, tie-down roping, team roping, and steer wrestling. Buy tickets, RV passes, and mutton busting signups online.",
  path: "/",
});

export default function HomePage() {
  return (
    <main className="flex-1">
      <HomeSchema />
      <Hero
        eyebrow={HOME.hero.eyebrow}
        title={HOME.hero.title}
        subtitle={HOME.hero.subtitle}
        cta={HOME.hero.cta}
        backgroundImage={HOME.hero.backgroundImage}
      />

      <Section variant="none">
        <Container>
          <div className="grid gap-10 lg:gap-16 md:grid-cols-2 items-center">
            <Reveal className="space-y-6" stagger={0.12}>
              <h2 className="font-display text-4xl md:text-5xl tracking-wide uppercase">
                {HOME.intro.heading}
              </h2>
              {HOME.intro.body.map((p, i) => (
                <p key={i} className="text-lg leading-relaxed">
                  {p}
                </p>
              ))}
              <div>
                <Button
                  render={<Link href="/schedule" />}
                  nativeButton={false}
                  size="lg"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-display tracking-widest uppercase px-6 py-6 text-base"
                >
                  See the Schedule
                  <span aria-hidden="true" className="ml-2">&rarr;</span>
                </Button>
              </div>
            </Reveal>
            <figure>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-muted shadow-sm">
                <Image
                  src={HOME.gallery.images[0]?.src ?? "/images/home/hero.webp"}
                  alt={HOME.gallery.images[0]?.alt ?? "Lake Havasu Stampede"}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              {HOME.gallery.images[0]?.credit && (
                <figcaption className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">
                  Photo by {HOME.gallery.images[0].credit}
                </figcaption>
              )}
            </figure>
          </div>
        </Container>
      </Section>

      <TicketCards tone="muted" />

      <BeyondTickets />

      <Section tone="muted">
        <Container>
          <div className="max-w-3xl mb-10">
            <h2 className="font-display text-4xl md:text-5xl tracking-wide uppercase">
              {HOME.gallery.heading}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              {HOME.gallery.lede}
            </p>
          </div>
          {HOME.gallery.images.length > 0 && (
            <GalleryCarousel images={HOME.gallery.images} />
          )}
        </Container>
      </Section>
    </main>
  );
}
