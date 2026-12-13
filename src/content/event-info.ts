import { RV_PASS_URL } from "@/lib/config";

export const EVENT_INFO = {
  heading: "Event Info",
  lede: "Everything you need to know before you ride into Lake Havasu City for the Stampede.",
  sections: {
    gates: {
      heading: "Gates and Times",
      body: [
        "Gates open two hours before each performance.",
        "Friday March 19: gates 5:00 PM, rodeo 7:00 PM.",
        "Saturday March 20: gates 5:00 PM, rodeo 7:00 PM.",
        "Sunday March 21: gates 1:00 PM, rodeo 3:00 PM.",
      ],
    },
    policies: {
      heading: "Policies",
      items: [
        ["Outside food and drinks", "Not permitted. Food trucks and a beverage booth are on-site."],
        ["Coolers", "Not permitted."],
        ["Pets", "Not permitted. Service animals welcome."],
        ["Re-entry", "Hand stamp required at the gate."],
        ["ADA accessibility", "Accessible viewing available. Ask staff on arrival."],
      ] as [string, string][],
    },
    vendors: {
      heading: "Vendors",
      intro: [
        "Booth fee is $300. You furnish your own booth. We provide bare ground, water on the grounds, and limited 110v electricity (a generator is strongly recommended).",
      ],
      requirements: [
        "You are responsible for paying your own taxes.",
        "You must carry a certificate of insurance and a Lake Havasu City business license.",
        "Booths must be set up and ready by 5:00 PM Friday March 19, 5:00 PM Saturday March 20, and 1:00 PM Sunday March 21. Performances start at 7 PM Friday, 7 PM Saturday, and 3 PM Sunday. Gates open two hours before each performance.",
        "Booths cannot be broken down early. The full event runs through Sunday afternoon; vendors must be out by noon on Monday.",
        "You are responsible for picking up your own trash.",
        "There is no on-site security after each performance ends.",
      ],
      apply: {
        label: "Apply as a Vendor",
        email: "info@havasustampede.com",
        contactName: "Toni",
      },
    },
    rv: {
      heading: "RV Passes",
      body: [
        "RV passes for the 2027 Stampede weekend are sold through our ticketing partner SeatMaxx. Reserve your spot early; availability is limited.",
      ],
      cta: { label: "Buy an RV Pass", href: RV_PASS_URL },
    },
    sponsors: {
      heading: "Sponsors",
      body: [
        "The Stampede runs on community sponsorship. We work with local and regional partners across every price tier, from arena-side banners to presenting-sponsor placements. Email us for the current sponsorship deck.",
      ],
      cta: { label: "Become a Sponsor", email: "info@havasustampede.com" },
    },
  },
};
