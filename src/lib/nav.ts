export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Schedule", href: "/#schedule" },
  { label: "Sponsors", href: "/#sponsors" },
  { label: "Vendor", href: "/#vendor" },
  { label: "RV", href: "/#rv" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
  { label: "Tickets", href: "https://seatmaxx.com/e/lake-havasu-stampede/lake-havasu-stampede-2027-xpz7", external: true },
];
