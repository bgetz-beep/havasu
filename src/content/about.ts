import type { GalleryImage } from "@/lib/types";

export const ABOUT = {
  heading: "About the Stampede",
  lede: "Professional rodeo on the Havasu dirt, every March.",
  story: {
    heading: "What We Ride For",
    paragraphs: [
      "The Lake Havasu Stampede brings PRCA professional rodeo to Lake Havasu City, Arizona. Three nights of bareback, saddle bronc, bull riding, barrel racing, tie-down roping, team roping, and steer wrestling.",
      "The Stampede is produced by a community of volunteers, stock contractors, sponsors, and local businesses who believe Lake Havasu deserves a weekend of pro rodeo every spring.",
    ],
  },
  image: {
    src: "/images/home/hero.avif",
    alt: "Saddle bronc action at the Lake Havasu Stampede",
    credit: "Ian McGivney",
  } satisfies Partial<GalleryImage>,
};
