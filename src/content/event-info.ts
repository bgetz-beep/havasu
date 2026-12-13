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
      body: [
        "Interested in a vendor booth at the 2027 Stampede? Reach out through the contact form and select Vendor Inquiry.",
      ],
    },
    rv: {
      heading: "RV Camping",
      body: [
        "RV camping information for the 2027 Stampede weekend will be posted here as it is finalized. For current questions, contact us.",
      ],
    },
    sponsors: {
      heading: "Sponsors",
      body: [
        "The Stampede runs on community sponsorship. Local businesses interested in sponsoring the 2027 event should contact us for the sponsorship deck.",
      ],
    },
  },
};
