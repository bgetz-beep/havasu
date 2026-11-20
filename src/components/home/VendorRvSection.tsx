import type { NormalizedExternalLinks } from "@/lib/data";

export function VendorRvSection({ links }: { links: NormalizedExternalLinks }) {
  return (
    <section id="vendor" className="bg-bone py-20 px-6 scroll-mt-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_8px_1fr] gap-10 md:gap-0">
        <div className="md:pr-10">
          <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
            Vendor Information
          </p>
          <h2 className="font-display text-4xl md:text-6xl mt-3 mb-6 uppercase">
            Sell at the Stampede
          </h2>
          <p className="font-body text-base text-ink/85 leading-relaxed">
            Vendor applications for the 2027 Havasu Stampede are reviewed on a
            rolling basis. Priority is given to Arizona-based food and craft
            vendors.
          </p>
          <a
            href={links.vendorApplicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-ink pb-1 hover:text-blood hover:border-blood transition-colors"
          >
            Apply Now <span aria-hidden="true">-&gt;</span>
          </a>
        </div>
        <div className="hidden md:block bg-ink" aria-hidden="true" />
        <div className="md:pl-10" id="rv">
          <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
            RV Information
          </p>
          <h2 className="font-display text-4xl md:text-6xl mt-3 mb-6 uppercase">
            Stay at the Grounds
          </h2>
          <p className="font-body text-base text-ink/85 leading-relaxed">
            Dry camping passes are available for all three nights of the
            Stampede. First come, first served. Shared water and dump facilities.
            No hookups on-site.
          </p>
          <a
            href={links.rvReservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-ink pb-1 hover:text-blood hover:border-blood transition-colors"
          >
            Reserve RV Pass <span aria-hidden="true">-&gt;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
