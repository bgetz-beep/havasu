import type { NormalizedEvent } from "@/lib/data";

export function AtAGlance({ event }: { event: NormalizedEvent }) {
  const venue = event.venue.name
    ? event.venue.name.split(",")[0]
    : "Lake Havasu City, Arizona";
  return (
    <section className="bg-sand py-20 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-0">
        <div className="px-6 py-6 md:py-0 md:border-r-[4px] md:border-ink">
          <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">What</p>
          <p className="font-display text-3xl md:text-4xl mt-2 uppercase text-ink">
            PRCA Sanctioned
          </p>
        </div>
        <div className="px-6 py-6 md:py-0 border-t-[4px] md:border-t-0 border-ink md:border-r-[4px]">
          <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">When</p>
          <p className="font-display text-3xl md:text-4xl mt-2 uppercase text-ink">
            3 Nights
          </p>
        </div>
        <div className="px-6 py-6 md:py-0 border-t-[4px] md:border-t-0 border-ink">
          <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">Where</p>
          <p className="font-display text-3xl md:text-4xl mt-2 uppercase text-ink">{venue}</p>
        </div>
      </div>
    </section>
  );
}
