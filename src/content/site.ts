import type { NavItem } from "@/lib/types";

export const SITE = {
  name: "Lake Havasu Stampede",
  shortName: "Lake Havasu Stampede",
  location: "Lake Havasu City, Arizona",
  eventDates: "March 19-21, 2027",
  venue: {
    name: "Lake Havasu Rodeo Arena",
    address: "TBD",
    city: "Lake Havasu City",
    state: "AZ",
    zip: "86403",
  },
  social: {
    instagram: "https://instagram.com/havasustampede",
    facebook: "https://facebook.com/havasustampede",
  },
  email: "info@havasustampede.com",
};

export const NAV: NavItem[] = [
  { href: "/schedule", label: "Schedule" },
  { href: "/event-info", label: "Event Info" },
  { href: "/about", label: "About" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];
