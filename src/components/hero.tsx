"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const line = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const WAVE_CYCLE = 6; // seconds - one burst, then rest
const WAVE_PEAK = 0.12; // fraction of cycle when each letter peaks
const WAVE_SETTLED = 0.24; // fraction of cycle when each letter is back at 0

function WaveTitle({ title, startDelay = 0.6 }: { title: string; startDelay?: number }) {
  // Split preserving spaces so the gap stays natural.
  const chars = Array.from(title);
  return (
    <span className="inline-flex flex-nowrap whitespace-nowrap">
      {chars.map((ch, i) => {
        if (ch === " ") {
          return <span key={i} className="inline-block w-[0.3em]" />;
        }
        return (
          <motion.span
            key={i}
            className="inline-block will-change-transform"
            animate={{ y: ["0%", "-22%", "0%", "0%"] }}
            transition={{
              duration: WAVE_CYCLE,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, WAVE_PEAK, WAVE_SETTLED, 1],
              delay: startDelay + i * 0.06,
            }}
          >
            {ch}
          </motion.span>
        );
      })}
    </span>
  );
}

export function Hero({
  eyebrow,
  title,
  subtitle,
  cta,
  backgroundImage,
  brandImage,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  cta?: { label: string; href: string; external?: boolean };
  backgroundImage: string;
  brandImage?: { src: string; alt: string; width: number; height: number };
}) {
  return (
    <section className="relative overflow-hidden min-h-[88vh] flex items-end">
      <motion.div
        initial={{ scale: 1.12, x: "-1%", y: "-1%" }}
        animate={{
          scale: [1.12, 1.0, 1.04, 1.0, 1.12],
          x: ["-1%", "0%", "1%", "0%", "-1%"],
          y: ["-1%", "0%", "0.5%", "0%", "-1%"],
        }}
        transition={{
          duration: 36,
          times: [0, 0.08, 0.5, 0.92, 1],
          ease: "easeInOut",
          repeat: Infinity,
        }}
        className="absolute inset-0"
      >
        <Image
          src={backgroundImage}
          alt=""
          fill
          priority
          className="object-cover object-top"
        />
      </motion.div>

      <div className="absolute inset-0 bg-primary/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(26,19,16,0.55))]" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto max-w-7xl px-4 pb-20 md:pb-28 text-primary-foreground w-full"
      >
        {eyebrow && (
          <motion.p
            variants={line}
            className="font-display uppercase tracking-[0.3em] text-sm md:text-base text-accent flex items-center"
          >
            <span className="inline-block w-10 h-px bg-accent mr-3" />
            {eyebrow}
          </motion.p>
        )}

        {brandImage ? (
          <motion.h1
            variants={line}
            className="mt-5 w-full max-w-[min(85vw,520px)] text-primary-foreground"
            aria-label={brandImage.alt}
          >
            <Image
              src={brandImage.src}
              alt={brandImage.alt}
              width={brandImage.width}
              height={brandImage.height}
              priority
              className="w-full h-auto brightness-0 invert drop-shadow-lg"
            />
            <span className="sr-only">{title}</span>
          </motion.h1>
        ) : (
          <motion.h1
            variants={line}
            className="mt-4 font-display text-[clamp(2.75rem,13vw,9rem)] tracking-wide uppercase leading-[0.9] whitespace-nowrap"
          >
            <WaveTitle title={title} />
          </motion.h1>
        )}

        {brandImage && (
          <motion.p
            variants={line}
            className="mt-6 font-display uppercase tracking-wide text-primary-foreground text-[clamp(2.5rem,10vw,6rem)] leading-[0.95] whitespace-nowrap"
          >
            <WaveTitle title={title} />
          </motion.p>
        )}

        {!brandImage && subtitle && (
          <motion.p
            variants={line}
            className="mt-6 text-xl md:text-2xl max-w-2xl opacity-95"
          >
            {subtitle}
          </motion.p>
        )}

        {cta && (
          <motion.div variants={line} className="mt-10">
            {cta.external ? (
              <Button
                render={
                  <a href={cta.href} target="_blank" rel="noopener noreferrer" />
                }
                nativeButton={false}
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-display tracking-widest uppercase px-8 py-6 text-base"
              >
                {cta.label}
              </Button>
            ) : (
              <Button
                render={<Link href={cta.href} />}
                nativeButton={false}
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-display tracking-widest uppercase px-8 py-6 text-base"
              >
                {cta.label}
              </Button>
            )}
            <div className="mt-4 flex flex-col gap-3">
              <Link
                href="/schedule"
                className="inline-flex items-center font-display uppercase tracking-widest text-sm border border-primary-foreground/60 rounded-md px-5 py-2.5 text-primary-foreground hover:border-accent hover:text-accent transition-colors w-fit"
              >
                See Schedule
                <span aria-hidden="true" className="ml-2">&rarr;</span>
              </Link>
              <Link
                href="/contact#find-tickets"
                className="inline-flex items-center font-display uppercase tracking-widest text-sm text-primary-foreground/90 hover:text-accent transition-colors"
              >
                Find My Tickets
                <span aria-hidden="true" className="ml-2 transition-transform hover:translate-x-1">&rarr;</span>
              </Link>
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
