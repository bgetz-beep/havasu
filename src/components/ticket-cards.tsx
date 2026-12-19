"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { PERFORMANCES } from "@/lib/config";
import { HOME } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;

const grid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 48, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: EASE },
  },
};

type Card = {
  day: string;
  date: string;
  body: string;
  cta: string;
  href: string;
  image: { src: string; alt: string };
};

function fallbackImage(i: number) {
  const img = HOME.gallery.images[i];
  return img
    ? { src: img.src, alt: img.alt }
    : { src: "/images/home/hero.webp", alt: "Lake Havasu Stampede arena action" };
}

const CARDS: Card[] = [
  {
    day: "Friday",
    date: "March 19",
    body: "Gates 5 PM · Rodeo 7 PM",
    cta: "Buy Friday Tickets",
    href: PERFORMANCES.friday,
    image: fallbackImage(0),
  },
  {
    day: "Saturday",
    date: "March 20",
    body: "Gates 5 PM · Rodeo 7 PM",
    cta: "Buy Saturday Tickets",
    href: PERFORMANCES.saturday,
    image: fallbackImage(1),
  },
  {
    day: "Sunday",
    date: "March 21",
    body: "Gates 1 PM · Rodeo 3 PM",
    cta: "Buy Sunday Tickets",
    href: PERFORMANCES.sunday,
    image: fallbackImage(4),
  },
];

export function TicketCards({ tone }: { tone?: "default" | "muted" | "primary" } = {}) {
  return (
    <Section tone={tone}>
      <Container>
        <div className="max-w-3xl mb-12 text-center mx-auto">
          <p className="font-display uppercase tracking-[0.3em] text-sm text-accent">
            March 19-21, 2027 · Lake Havasu City, AZ
          </p>
          <h2 className="mt-3 font-display text-4xl md:text-6xl tracking-wide uppercase">
            Pick Your Night
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={grid}
          className="grid gap-6 md:grid-cols-3"
        >
          {CARDS.map((c) => (
            <motion.a
              key={c.date}
              variants={cardVariant}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-xl aspect-[4/5] bg-primary text-primary-foreground shadow-lg hover:shadow-2xl transition-shadow focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <Image
                src={c.image.src}
                alt={c.image.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

              <div className="absolute top-5 left-5 z-10">
                <span className="inline-flex items-center rounded-full bg-accent/95 px-3 py-1 text-xs font-display uppercase tracking-widest text-accent-foreground">
                  PRCA Sanctioned
                </span>
              </div>

              <div className="relative z-10 flex h-full flex-col justify-end p-5 md:p-8">
                <p className="font-display uppercase tracking-widest text-sm opacity-90">
                  {c.day}
                </p>
                <p className="mt-1 font-display text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase leading-[0.9]">
                  {c.date}
                </p>
                <p className="mt-4 text-base md:text-lg text-primary-foreground/90">
                  {c.body}
                </p>
                <span className="mt-6 inline-flex w-fit items-center rounded-md bg-accent px-6 py-3 text-accent-foreground font-display uppercase tracking-wide text-sm md:text-base shadow-md group-hover:bg-accent/90 group-hover:translate-y-[-2px] transition">
                  {c.cta}
                  <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">
                    &rarr;
                  </span>
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>

        <div className="mt-12 max-w-4xl mx-auto border-y border-foreground/10 py-6 md:py-8">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
            <div className="flex-shrink-0 text-center md:text-left">
              <p className="font-display uppercase tracking-[0.25em] text-xs text-muted-foreground">
                Official Ticket Seller
              </p>
              <div className="mt-3 flex md:justify-start justify-center">
                <Image
                  src="/images/logo/seatmaxx.png"
                  alt="SeatMaxx"
                  width={720}
                  height={144}
                  className="h-10 md:h-12 w-auto"
                />
              </div>
            </div>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-center md:text-left">
              SeatMaxx is the official ticket seller for the Legends of the West PRCA Rodeo. Do not purchase tickets from resellers or any other site. Only tickets bought through the links above are guaranteed valid at the gate.
            </p>
          </div>
        </div>

        <p className="mt-8 text-center text-sm md:text-base text-muted-foreground">
          Already have tickets?{" "}
          <Link
            href="/contact#find-tickets"
            className="font-display uppercase tracking-wide text-accent underline-offset-4 hover:underline"
          >
            Find My Tickets &rarr;
          </Link>
        </p>
      </Container>
    </Section>
  );
}
