import Image from "next/image";
import type { NormalizedSponsor } from "@/lib/data";

const TIER_ORDER = ["Title", "Gold", "Silver"] as const;

export function SponsorsWall({ sponsors }: { sponsors: NormalizedSponsor[] }) {
  return (
    <section id="sponsors" className="bg-cream border-b-2 border-charcoal py-20 px-6 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <p className="font-body text-sm text-charcoal/70">Partners</p>
        <h2 className="font-display text-5xl md:text-7xl mt-2 mb-12 uppercase">
          Proudly Sponsored By
        </h2>
        {TIER_ORDER.map((tier) => {
          const inTier = sponsors.filter((s) => s.tier === tier);
          if (inTier.length === 0) return null;
          return (
            <div key={tier} className="mb-12">
              <p className="font-body text-sm text-charcoal/70 mb-4">
                {tier} Sponsors
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 items-center">
                {inTier.map((s) => (
                  <div
                    key={s.name}
                    className="relative aspect-[3/2] grayscale hover:grayscale-0 transition"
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
