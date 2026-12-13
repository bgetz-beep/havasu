"use client";

import { motion } from "framer-motion";
import type { Sponsor } from "@/lib/types";

const EASE = [0.22, 1, 0.36, 1] as const;

const grid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } },
};

const tile = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE },
  },
};

export function SponsorsGrid({ items }: { items: Sponsor[] }) {
  return (
    <motion.ul
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={grid}
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 md:gap-8"
    >
      {items.map((s) => {
        const content = s.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={s.logo}
            alt={s.name}
            loading="lazy"
            className="max-h-24 md:max-h-28 w-auto object-contain"
          />
        ) : (
          <span className="font-display uppercase tracking-wide text-sm text-center">
            {s.name}
          </span>
        );
        return (
          <motion.li
            key={`${s.name}-${s.logo ?? ""}`}
            variants={tile}
            className="flex items-center justify-center rounded-lg border border-border bg-card p-4 md:p-6 aspect-[3/2]"
          >
            {s.url ? (
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full h-full"
                aria-label={s.name}
              >
                {content}
              </a>
            ) : (
              content
            )}
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
