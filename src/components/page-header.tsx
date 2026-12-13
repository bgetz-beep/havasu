"use client";

import { motion } from "framer-motion";
import { Container } from "./container";

const EASE = [0.22, 1, 0.36, 1] as const;

export function PageHeader({
  heading,
  lede,
  eyebrow,
}: {
  heading: string;
  lede?: string;
  eyebrow?: string;
}) {
  return (
    <div className="relative overflow-hidden bg-primary text-primary-foreground pt-32 pb-12 sm:pt-40 sm:pb-16 md:pt-48 md:pb-24">
      <Container>
        {eyebrow && (
          <motion.p
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="font-display uppercase tracking-[0.3em] text-sm text-accent flex items-center"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
              style={{ transformOrigin: "left" }}
              className="inline-block w-10 h-px bg-accent mr-3"
            />
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: eyebrow ? 0.25 : 0.15 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase leading-[0.95] break-words"
        >
          {heading}
        </motion.h1>
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.0, ease: EASE, delay: eyebrow ? 0.5 : 0.4 }}
          style={{ transformOrigin: "left" }}
          className="mt-6 block h-[2px] w-24 bg-accent"
        />
        {lede && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: eyebrow ? 0.55 : 0.45 }}
            className="mt-6 text-base sm:text-lg md:text-xl opacity-90 max-w-2xl"
          >
            {lede}
          </motion.p>
        )}
      </Container>
    </div>
  );
}
