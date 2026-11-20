import Image from "next/image";
import type { NormalizedSponsor } from "@/lib/data";

const TIER_ORDER = ["Presenting", "Gold", "Silver"] as const;

const TIER_CELL_HEIGHT: Record<(typeof TIER_ORDER)[number], string> = {
  Presenting: "h-32 md:h-48",
  Gold: "h-24 md:h-32",
  Silver: "h-16 md:h-20",
};

const TIER_COLS: Record<(typeof TIER_ORDER)[number], string> = {
  Presenting: "grid-cols-1 md:grid-cols-2",
  Gold: "grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
  Silver: "grid-cols-3 md:grid-cols-5 lg:grid-cols-7",
};

export function SponsorsWall({ sponsors }: { sponsors: NormalizedSponsor[] }) {
  return (
    <section id="sponsors" className="bg-sand py-20 px-6 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
          Partners
        </p>
        <h2 className="font-display text-5xl md:text-7xl mt-3 mb-14 uppercase">
          Proudly Sponsored By
        </h2>
        {TIER_ORDER.map((tier) => {
          const inTier = sponsors.filter((s) => s.tier === tier);
          if (inTier.length === 0) return null;
          return (
            <div key={tier} className="mb-16">
              <h3 className="font-display text-2xl md:text-3xl uppercase text-ink inline-block pb-2 border-b-[8px] border-blood mb-10">
                {tier}
              </h3>
              <div className={`grid gap-8 items-center ${TIER_COLS[tier]}`}>
                {inTier.map((s) => (
                  <div
                    key={s.name}
                    className={`relative ${TIER_CELL_HEIGHT[tier]} grayscale hover:grayscale-0 transition`}
                  >
                    <Image
                      src={s.logo}
                      alt={`${s.name} logo`}
                      fill
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
