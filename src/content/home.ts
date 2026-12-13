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
        title: "RV Passes",
        body:
          "Park your rig for the weekend. RV passes are sold through our ticketing partner SeatMaxx.",
        cta: "Buy RV Pass",
        href: RV_PASS_URL,
        external: true,
      },
      {
        title: "Vendors",
        body:
          "Booth fee is $300. Bring your own setup; we provide bare ground, water, and limited 110v electricity. See Event Info for the full vendor terms.",
        cta: "Apply as a Vendor",
        href: VENDOR_MAILTO,
        external: false,
      },
      {
        title: "Sponsors",
        body:
          "Put your business in front of the Havasu Stampede crowd. See our current partners or reach out to join them.",
        cta: "View Sponsors",
        href: "/sponsors",
        external: false,
      },
      {
        title: "Mutton Busting",
        body:
          "Kids ride or race sheep, rodeo style (not a PRCA event). Ages 4 to 7, under 70 lbs. Sign up to put your rider on the dirt.",
        cta: "Sign Up",
        href: MUTTON_SIGNUP_MAILTO,
        external: false,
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
