import Image from "next/image";
import type { NormalizedEvent, NormalizedHero } from "@/lib/data";

export function Hero({ event, hero }: { event: NormalizedEvent; hero: NormalizedHero }) {
  const venueName = event.venue.name || "Lake Havasu Rough Riders Arena";
  return (
    <section className="relative h-[85vh] min-h-[600px] overflow-hidden bg-ink">
      <Image
        src={hero.src}
        alt={hero.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-ink/35" aria-hidden="true" />
      <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-16">
        <p className="font-mono text-[11px] lg:text-xs tracking-[0.3em] text-bone uppercase mb-3">
          PRCA Sanctioned Rodeo
        </p>
        <h1 className="font-display text-bone uppercase leading-[0.85] whitespace-pre-line text-[clamp(4rem,10vw,10rem)]">
          {hero.headline}
        </h1>
        <p className="font-display text-blood uppercase mt-6 text-[clamp(1.5rem,3vw,3rem)] leading-none">
          {event.dateDisplay}
        </p>
        <p className="font-mono text-[11px] lg:text-xs tracking-[0.2em] text-bone/80 uppercase mt-2">
          {venueName}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a
            href="#tickets"
            className="bg-blood text-bone font-display text-base lg:text-lg uppercase px-8 py-4 hover:bg-bone hover:text-ink transition-colors"
          >
            Get Tickets
          </a>
          <a
            href="#schedule"
            className="font-mono text-xs tracking-[0.2em] text-bone uppercase border-b-2 border-bone pb-1 hover:text-blood hover:border-blood transition-colors"
          >
            See the Schedule
          </a>
        </div>
      </div>
    </section>
  );
}
