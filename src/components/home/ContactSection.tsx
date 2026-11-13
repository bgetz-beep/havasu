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
    <section
      id="contact"
      className="bg-cream border-b-2 border-charcoal py-20 px-6 scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto">
        <p className="font-body text-sm text-charcoal/70">Get in Touch</p>
        <h2 className="font-display text-5xl md:text-7xl mt-2 mb-12 uppercase">
          Contact
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 font-body text-base">
          <div className="space-y-2">
            <p className="text-sm text-charcoal/70">Email</p>
            <a
              href={`mailto:${contact.email}`}
              className="font-display text-2xl underline underline-offset-4 break-all"
            >
              {contact.email}
            </a>
          </div>
          {contact.phone && (
            <div className="space-y-2">
              <p className="text-sm text-charcoal/70">Phone</p>
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="font-display text-2xl underline underline-offset-4"
              >
                {contact.phone}
              </a>
            </div>
          )}
          <div className="space-y-2">
            <p className="text-sm text-charcoal/70">Venue</p>
            <p className="font-display text-xl">{event.venue.name}</p>
            <p>{event.venue.address}</p>
            <a
              href={event.venue.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block underline underline-offset-4"
            >
              Get directions ↗
            </a>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-charcoal/70">Follow</p>
            <div className="flex gap-6">
              <ExternalLink
                href={contact.facebookUrl}
                className="font-display text-xl underline underline-offset-4"
              >
                Facebook
              </ExternalLink>
              <ExternalLink
                href={contact.instagramUrl}
                className="font-display text-xl underline underline-offset-4"
              >
                Instagram
              </ExternalLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
