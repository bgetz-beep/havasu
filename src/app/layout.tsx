import type { Metadata } from "next";
import { Alfa_Slab_One, Playfair_Display, Source_Serif_4, Oswald } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import StickyTicketBar from "@/components/sticky-ticket-bar";

const alfaSlab = Alfa_Slab_One({
  variable: "--font-alfa-slab",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.havasustampede.com/"),
  title: {
    default: "Lake Havasu Stampede · PRCA Rodeo · March 19-21, 2027",
    template: "%s | Lake Havasu Stampede",
  },
  description:
    "PRCA-sanctioned rodeo in Lake Havasu City, Arizona on March 19-21, 2027. Three nights of professional rodeo.",
  alternates: { canonical: "https://www.havasustampede.com/" },
  openGraph: {
    type: "website",
    siteName: "Lake Havasu Stampede",
    url: "https://www.havasustampede.com/",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${alfaSlab.variable} ${playfair.variable} ${sourceSerif.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
        <StickyTicketBar />
      </body>
    </html>
  );
}
