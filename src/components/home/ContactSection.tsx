import type { NormalizedContact, NormalizedEvent } from "@/lib/data";
import { ExternalLink } from "@/components/primitives/ExternalLink";

export function ContactSection({
  event,
  contact,
}: {
  event: NormalizedEvent;
  contact: NormalizedContact;
}) {
  return (
    <section id="contact" className="bg-bone py-20 px-6 scroll-mt-24">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
            Get in Touch
          </p>
          <h2 className="font-display text-5xl md:text-7xl mt-3 mb-10 uppercase">
            Questions?
          </h2>
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase mb-2">
                Email
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="font-display text-2xl md:text-3xl uppercase text-ink hover:text-blood break-all"
              >
                {contact.email}
              </a>
            </div>
            {contact.phone && (
              <div>
                <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase mb-2">
                  Phone
                </p>
                <a
                  href={`tel:${contact.phone.replace(/\s/g, "")}`}
                  className="font-display text-2xl md:text-3xl uppercase text-ink hover:text-blood"
                >
                  {contact.phone}
                </a>
              </div>
            )}
            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase mb-2">
                Venue
              </p>
              <p className="font-display text-xl uppercase">{event.venue.name}</p>
              <p className="font-body text-sm text-ink/70 mt-1">{event.venue.address}</p>
            </div>
            <div className="flex gap-6">
              <ExternalLink
                href={contact.facebookUrl}
                className="font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-ink pb-1"
              >
                Facebook
              </ExternalLink>
              <ExternalLink
                href={contact.instagramUrl}
                className="font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-ink pb-1"
              >
                Instagram
              </ExternalLink>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-6">
          <a
            href="#tickets"
            className="bg-blood text-bone font-display text-xl md:text-2xl uppercase px-8 py-6 text-center hover:bg-ink transition-colors"
          >
            Buy Tickets
          </a>
          <a
            href="#schedule"
            className="border-2 border-ink text-ink font-display text-xl md:text-2xl uppercase px-8 py-6 text-center hover:bg-ink hover:text-bone transition-colors"
          >
            View Schedule
          </a>
        </div>
      </div>
    </section>
  );
}
