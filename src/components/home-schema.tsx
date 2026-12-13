import { SITE } from "@/content/site";
import { SITE_URL, TICKETS_URL, PERFORMANCES } from "@/lib/config";
import { FAQS } from "@/content/faqs";
import { HOME } from "@/content/home";

export function HomeSchema() {
  const eventImages = HOME.gallery.images.slice(0, 3).map((i) => i.src);
  const perfBase = {
    "@type": "Event" as const,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@id": `${SITE_URL}/#venue` },
    organizer: { "@id": `${SITE_URL}/#organization` },
    image: eventImages,
  };

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE.name,
        alternateName: ["Lake Havasu Stampede", "Havasu Stampede", "LHS Rodeo"],
        url: SITE_URL,
        logo: `${SITE_URL}/images/logo/lhs-logo.jpg`,
        email: SITE.email,
        sameAs: [SITE.social.facebook, SITE.social.instagram],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE.name,
        description: `PRCA-sanctioned rodeo in Lake Havasu City, Arizona on ${SITE.eventDates}.`,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": ["Place", "TouristAttraction"],
        "@id": `${SITE_URL}/#venue`,
        name: SITE.venue.name,
        url: `${SITE_URL}/event-info`,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE.venue.address,
          addressLocality: SITE.venue.city,
          addressRegion: SITE.venue.state,
          postalCode: SITE.venue.zip,
          addressCountry: "US",
        },
      },
      {
        ...perfBase,
        "@id": `${SITE_URL}/#event-fri`,
        name: `${SITE.name} - Friday`,
        startDate: "2027-03-19T19:00:00-07:00",
        endDate: "2027-03-19T22:00:00-07:00",
        description: `${SITE.name} Friday night performance.`,
        url: SITE_URL,
        offers: {
          "@type": "Offer",
          url: PERFORMANCES.friday,
          availability: "https://schema.org/InStock",
          priceCurrency: "USD",
        },
      },
      {
        ...perfBase,
        "@id": `${SITE_URL}/#event-sat`,
        name: `${SITE.name} - Saturday`,
        startDate: "2027-03-20T19:00:00-07:00",
        endDate: "2027-03-20T22:00:00-07:00",
        description: `${SITE.name} Saturday night performance.`,
        url: SITE_URL,
        offers: {
          "@type": "Offer",
          url: PERFORMANCES.saturday,
          availability: "https://schema.org/InStock",
          priceCurrency: "USD",
        },
      },
      {
        ...perfBase,
        "@id": `${SITE_URL}/#event-sun`,
        name: `${SITE.name} - Sunday`,
        startDate: "2027-03-21T15:00:00-07:00",
        endDate: "2027-03-21T18:00:00-07:00",
        description: `${SITE.name} Sunday matinee performance.`,
        url: SITE_URL,
        offers: {
          "@type": "Offer",
          url: PERFORMANCES.sunday,
          availability: "https://schema.org/InStock",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.items.slice(0, 5).map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
