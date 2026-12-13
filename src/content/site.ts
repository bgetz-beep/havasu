import type { NavItem } from "@/lib/types";

export const SITE = {
  name: "Lake Havasu Stampede",
  shortName: "Lake Havasu Stampede",
  location: "Lake Havasu City, Arizona",
  eventDates: "March 19-21, 2027",
  venue: {
    name: "Lake Havasu Rodeo Grounds",
    address: "7602 Dub Campbell Pkwy",
    city: "Lake Havasu",
    state: "AZ",
    zip: "86406",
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
  { href: "/sponsors", label: "Sponsors" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
