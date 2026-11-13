import type { NormalizedEvent } from "@/lib/data";

export function AtAGlance({ event }: { event: NormalizedEvent }) {
  const venue = event.venue.name
    ? event.venue.name.split(",")[0]
    : "Lake Havasu City, Arizona";
  const kind = event.prcaSanctioned ? "PRCA Sanctioned Rodeo" : "Professional Rodeo";
  return (
    <section className="bg-cream py-16 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 divide-y-2 md:divide-y-0 md:divide-x-2 divide-charcoal">
        <div className="md:px-6 pb-6 md:pb-0">
          <p className="font-body text-sm text-charcoal/70">What</p>
          <p className="font-display text-2xl md:text-3xl mt-1 uppercase">{kind}</p>
        </div>
        <div className="md:px-6 py-6 md:py-0">
          <p className="font-body text-sm text-charcoal/70">When</p>
          <p className="font-display text-2xl md:text-3xl mt-1 uppercase">{event.dateDisplay}</p>
        </div>
        <div className="md:px-6 pt-6 md:pt-0">
          <p className="font-body text-sm text-charcoal/70">Where</p>
          <p className="font-display text-2xl md:text-3xl mt-1 uppercase">{venue}</p>
        </div>
      </div>
    </section>
  );
}
