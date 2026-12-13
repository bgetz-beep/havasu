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
    "The Lake Havasu Stampede is a PRCA-sanctioned professional rodeo in Lake Havasu City, Arizona, March 19-21, 2027. Three nights of bareback, saddle bronc, bull riding, barrel racing, tie-down roping, team roping, and steer wrestling. Tickets on sale now.",
  applicationName: "Lake Havasu Stampede",
  authors: [{ name: "Lake Havasu Stampede" }],
  creator: "Lake Havasu Stampede",
  publisher: "Lake Havasu Stampede",
  category: "Sports & Recreation",
  keywords: [
    "Lake Havasu Stampede",
    "Lake Havasu Rodeo",
    "Havasu Stampede",
    "Lake Havasu City rodeo",
    "PRCA rodeo Arizona",
    "Arizona rodeo 2027",
    "March 2027 rodeo",
    "bull riding Arizona",
    "barrel racing Arizona",
    "saddle bronc",
    "Lake Havasu Rodeo Grounds",
    "rodeo near Phoenix",
    "rodeo near Las Vegas",
    "Spring Break rodeo Arizona",
  ],
  alternates: { canonical: "https://www.havasustampede.com/" },
  openGraph: {
    type: "website",
    siteName: "Lake Havasu Stampede",
    url: "https://www.havasustampede.com/",
    locale: "en_US",
    title: "Lake Havasu Stampede · PRCA Rodeo · March 19-21, 2027",
    description:
      "Three nights of PRCA professional rodeo in Lake Havasu City, Arizona. Friday and Saturday 7 PM, Sunday 3 PM. Gates open two hours before each performance.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lake Havasu Stampede · PRCA Rodeo · March 19-21, 2027",
    description:
      "Three nights of PRCA professional rodeo in Lake Havasu City, Arizona.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false },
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
