import type { GalleryImage } from "@/lib/types";

export const ABOUT = {
  heading: "About Us",
  lede: "",
  story: {
    heading: "",
    paragraphs: [
      "The top Cowboys and Cowgirls in the sport of professional rodeo make their way to Lake Havasu to compete in all 7 major events of rodeo (Bareback Riding, Steer Wrestling, Tie Down Roping, Saddle Bronc Riding, Team Roping, Barrel Racing and Bull Riding). The Havasu Stampede is proud to be a part of the Professional Rodeo Cowboys Association!",
    ],
  },
  image: {
    src: "/images/home/hero.avif",
    alt: "Saddle bronc action at the Lake Havasu Stampede",
    credit: "Ian McGivney",
  } satisfies Partial<GalleryImage>,
};
