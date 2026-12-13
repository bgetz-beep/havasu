import type { GalleryImage } from "@/lib/types";
import { TICKETS_URL, RV_PASS_URL } from "@/lib/config";

const VENDOR_MAILTO =
  "mailto:info@havasustampede.com?subject=Vendor%20Inquiry%20-%20Lake%20Havasu%20Stampede";
const MUTTON_SIGNUP_MAILTO =
  "mailto:info@havasustampede.com?subject=Mutton%20Busting%20Signup%20-%20Lake%20Havasu%20Stampede";

export const HOME = {
  hero: {
    eyebrow: "March 19 · 20 · 21, 2027",
    title: "Lake Havasu Stampede",
    subtitle: "PRCA Rodeo · Lake Havasu City",
    cta: { label: "Get Tickets", href: TICKETS_URL, external: true },
    backgroundImage: "/images/home/hero.avif",
  },
  intro: {
    heading: "Three Nights on the Havasu Dirt",
    body: [
      "The Lake Havasu Stampede brings PRCA professional rodeo to the Arizona desert on March 19, 20, and 21, 2027. Friday and Saturday performances begin at 7:00 PM. Sunday rides at 3:00 PM. Gates open two hours before each show.",
      "Bull riding, bareback, saddle bronc, barrel racing, tie-down roping, team roping, and steer wrestling. Same cowboys and cowgirls you see on the national circuit, under the lights at Lake Havasu.",
    ],
  },
  beyond: {
    heading: "Also at the Stampede",
    cards: [
      {
        key: "rv",
        title: "RV Passes",
        image:
          "https://static.wixstatic.com/media/5b2504_9f971a40ff034c458bb65122d44514cf~mv2.jpg/v1/fill/w_671,h_274,al_c,lg_1,q_80,enc_avif,quality_auto/5b2504_9f971a40ff034c458bb65122d44514cf~mv2.jpg",
        imageAlt: "RV camping at the Lake Havasu Stampede",
        teaser:
          "Park your rig for the weekend. Only 30 overnight spots available.",
        details: {
          paragraphs: [
            "Come enjoy a weekend of PRCA Rodeo at the Lake Havasu Stampede. Stay overnight in the upper dry-camping lot and stroll down the hill to the arena.",
            "Only 30 overnight RV spots are available for purchase.",
          ],
          bullets: [
            "1 RV or motorhome per registration.",
            "You must also hold Premiere Box Seats or General Admission tickets for each day you camp.",
            "Arrive Thursday or Friday to park. Your QR code will be scanned.",
            "Other vehicles joining your party later must have Rodeo Tickets available for scanning.",
          ],
          cost: "Full-weekend overnight RV dry-camping pass: $150",
          schedule: [
            "Friday March 19, 2027: 7:00 PM",
            "Saturday March 20, 2027: 7:00 PM",
            "Sunday March 21, 2027: 3:00 PM",
            "Gates open two hours before each show.",
          ],
        },
        cta: { label: "Buy RV Pass", href: RV_PASS_URL, external: true },
      },
      {
        key: "vendors",
        title: "Vendors",
        image: "/images/beyond/vendors-booth.jpg",
        imageAlt: "Vendor booths at a past Lake Havasu Stampede",
        teaser:
          "Booth fee $300. Furnish your own setup; we provide ground, water, and limited 110v.",
        details: {
          paragraphs: [
            "You furnish your own booth. We provide bare ground and limited electricity (a generator is strongly recommended; on-site power is only 110v).",
          ],
          bullets: [
            "You are responsible for paying your own taxes.",
            "You must carry a certificate of insurance and a Lake Havasu City business license.",
            "Booths must be set up and ready by 5:00 PM Friday March 19, 5:00 PM Saturday March 20, and 1:00 PM Sunday March 21.",
            "Performances: Friday 7 PM, Saturday 7 PM, Sunday 3 PM. Gates open two hours prior.",
            "Booths cannot be broken down early. The event runs through Sunday afternoon; vendors must be out by noon Monday.",
            "You are responsible for picking up your own trash.",
            "Water is available on the grounds.",
            "There is no on-site security after each performance ends.",
          ],
          cost: "Booth fee: $300",
          contact:
            "To apply as a vendor, contact Toni at info@havasustampede.com.",
        },
        cta: {
          label: "Apply as a Vendor",
          href: VENDOR_MAILTO,
          external: false,
        },
      },
      {
        key: "sponsors",
        title: "Sponsors",
        image: "/images/beyond/sponsors-banner.jpg",
        imageAlt: "Sponsor banner run at a Lake Havasu Stampede performance",
        teaser:
          "Put your brand in front of the Stampede crowd across three performances.",
        details: {
          paragraphs: [
            "Sponsorships power the Lake Havasu Stampede. Arena-side banners, performance introductions, grand-entry presenting slots, program placements, and custom activations are all on the table.",
            "We work with local and regional partners across every price tier. Email us and we will send the current sponsorship deck with available packages, viewership numbers, and lead times.",
            "See the current roster at the Sponsors page, then reach out to discuss where your brand fits.",
          ],
          contact:
            "Email info@havasustampede.com for the current sponsorship deck.",
        },
        cta: { label: "View Sponsors", href: "/sponsors", external: false },
      },
      {
        key: "mutton",
        title: "Mutton Busting",
        image:
          "https://static.wixstatic.com/media/5b2504_101a644476b8417bab7d1d02fcd2bbdd~mv2.png/v1/fill/w_460,h_380,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/Mutton_Bustin_bmp.png",
        imageAlt: "Mutton busting at the Lake Havasu Stampede",
        teaser:
          "Kids ride sheep, rodeo style. Ages 4 to 7, under 70 lbs. Sign up below.",
        details: {
          paragraphs: [
            "Mutton busting is a rodeo event for kids, similar in spirit to bull riding or bronc riding, but kids ride or race sheep.",
            "This is not a PRCA event. It runs alongside the main performances as a crowd favorite.",
          ],
          bullets: [
            "Riders must be between the ages of 4 and 7.",
            "Riders must weigh under 70 lbs.",
          ],
        },
        cta: { label: "Sign Up", href: MUTTON_SIGNUP_MAILTO, external: false },
      },
    ],
  },
  gallery: {
    heading: "Scenes from the Arena",
    lede: "Photography from past Stampede performances.",
    images: [
      {
        src: "/images/gallery/action-1.avif",
        width: 1500,
        height: 1000,
        alt: "Rodeo action at the Lake Havasu Stampede",
      },
      {
        src: "/images/gallery/action-close.avif",
        width: 1000,
        height: 1500,
        alt: "Close-up of a rider at the Lake Havasu Stampede",
      },
      {
        src: "/images/gallery/action-rider.avif",
        width: 1500,
        height: 1000,
        alt: "Rider competing at the Lake Havasu Stampede",
      },
      {
        src: "/images/gallery/flag-ceremony.avif",
        width: 1000,
        height: 1500,
        alt: "Flag ceremony at the Lake Havasu Stampede",
      },
      {
        src: "/images/gallery/honeycutt-horses.avif",
        width: 1500,
        height: 1000,
        alt: "Honeycutt Horses at the Lake Havasu Stampede",
      },
      {
        src: "/images/gallery/action-2.avif",
        width: 1000,
        height: 1500,
        alt: "Rodeo action at the Lake Havasu Stampede",
      },
    ] as GalleryImage[],
  },
};
