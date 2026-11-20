export type GalleryOrientation = "portrait" | "landscape";
export type GalleryImage = {
  src: string;
  alt: string;
  orientation: GalleryOrientation;
};

export const mockGallery: GalleryImage[] = [
  {
    src: "/images/gallery/action-1.avif",
    alt: "Rodeo action at the Lake Havasu Stampede",
    orientation: "landscape",
  },
  {
    src: "/images/gallery/action-close.avif",
    alt: "Close-up of a rider at the Lake Havasu Stampede",
    orientation: "portrait",
  },
  {
    src: "/images/gallery/action-rider.avif",
    alt: "Rider competing at the Lake Havasu Stampede",
    orientation: "landscape",
  },
  {
    src: "/images/gallery/flag-ceremony.avif",
    alt: "Flag ceremony at the Lake Havasu Stampede",
    orientation: "portrait",
  },
  {
    src: "/images/gallery/honeycutt-horses.avif",
    alt: "Honeycutt Horses at the Lake Havasu Stampede",
    orientation: "landscape",
  },
  {
    src: "/images/gallery/action-2.avif",
    alt: "Rodeo action at the Lake Havasu Stampede",
    orientation: "portrait",
  },
];
