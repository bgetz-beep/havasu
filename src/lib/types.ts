export type NavItem = { href: string; label: string };

export type ScheduleItem = {
  time: string;
  event: string;
  location?: string;
  description?: string;
  startIso?: string;
  endIso?: string;
  ticketsUrl?: string;
};

export type ScheduleDay = {
  date: string;      // "2027-03-19"
  label: string;     // "Friday, March 19"
  items: ScheduleItem[];
};

export type FaqItem = { question: string; answer: string };

export type GalleryImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  credit?: string;
};

export type SponsorTier = {
  name: string;
  benefits: string[];
  priceLabel?: string;
};

export type Sponsor = {
  name: string;
  logo?: string;
  url?: string;
  tier?: string;
};

export type NewsPost = {
  slug: string;
  date: string;      // "2026-12-12"
  title: string;
  excerpt: string;
  body: string;      // plain text; paragraphs separated by blank lines
  cover?: string;
};
