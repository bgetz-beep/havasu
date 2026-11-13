import type { NormalizedExternalLinks } from "@/lib/data";

export function VendorRvSection({ links }: { links: NormalizedExternalLinks }) {
  return (
    <>
      <section
        id="vendor"
        className="bg-cream border-b-2 border-charcoal py-20 px-6 scroll-mt-20"
      >
        <div className="max-w-3xl mx-auto">
          <p className="font-body text-sm text-charcoal/70">Vendor Information</p>
          <h2 className="font-display text-5xl md:text-7xl mt-2 mb-6 uppercase">
            Sell at the Stampede
          </h2>
          <div className="font-body text-lg space-y-4">
            <p>
              Vendor applications for the 2027 Havasu Stampede are reviewed on a
              rolling basis. Priority is given to Arizona-based food and craft
              vendors.
            </p>
            <p>
              Booth fees and electrical requirements are detailed in the
              application packet.
            </p>
          </div>
          <a
            href={links.vendorApplicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 bg-terracotta text-cream px-6 py-3 font-body font-semibold hover:bg-ochre transition-colors"
          >
            Apply now ↗
          </a>
        </div>
      </section>
      <section
        id="rv"
        className="bg-sand border-b-2 border-charcoal py-20 px-6 scroll-mt-20"
      >
        <div className="max-w-3xl mx-auto">
          <p className="font-body text-sm text-charcoal/70">RV Information</p>
          <h2 className="font-display text-5xl md:text-7xl mt-2 mb-6 uppercase">
            Stay at the Grounds
          </h2>
          <div className="font-body text-lg space-y-4">
            <p>
              Dry camping passes are available for all three nights of the
              Stampede. First come, first served. Passes include access to
              shared water and dump facilities.
            </p>
            <p>
              Hookups are not available on-site. See the reservation link for
              current pricing.
            </p>
          </div>
          <a
            href={links.rvReservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 bg-turquoise text-cream px-6 py-3 font-body font-semibold hover:bg-ochre transition-colors"
          >
            Reserve RV pass ↗
          </a>
        </div>
      </section>
    </>
  );
}
