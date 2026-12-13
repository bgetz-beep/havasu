import type { GalleryImage } from "@/lib/types";
import { TICKETS_URL } from "@/lib/config";

export const HOME = {
  hero: {
    eyebrow: "Lake Havasu Stampede",
    title: "March 19 · 20 · 21",
    subtitle: "2027 · PRCA Rodeo · Lake Havasu City",
    cta: { label: "Get Tickets", href: TICKETS_URL, external: true },
    backgroundImage: "/images/home/hero.webp",
  },
  intro: {
    heading: "Three Nights on the Havasu Dirt",
    body: [
      "The Lake Havasu Stampede brings PRCA professional rodeo to the Arizona desert on March 19, 20, and 21, 2027. Friday and Saturday performances begin at 7:00 PM. Sunday rides at 3:00 PM. Gates open two hours before each show.",
      "Bull riding, bareback, saddle bronc, barrel racing, tie-down roping, team roping, and steer wrestling. Same cowboys and cowgirls you see on the national circuit, under the lights at Lake Havasu.",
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
