"use client";

import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

type Tone = "default" | "muted" | "primary";
type Variant = "fade-up" | "fade-left" | "fade-right" | "scale" | "none";

const toneClass: Record<Tone, string> = {
  default: "bg-background text-foreground",
  muted: "bg-muted text-foreground",
  primary: "bg-primary text-primary-foreground",
};

const variants: Record<Variant, Variants> = {
  "fade-up": { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } },
  "fade-left": { hidden: { opacity: 0, x: -36 }, visible: { opacity: 1, x: 0 } },
  "fade-right": { hidden: { opacity: 0, x: 36 }, visible: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } },
  none: { hidden: {}, visible: {} },
};

export function Section({
  tone = "default",
  variant = "fade-up",
  className,
  id,
  children,
}: {
  tone?: Tone;
  variant?: Variant;
  className?: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("py-16 md:py-24", toneClass[tone], className)}>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        variants={variants[variant]}
      >
        {children}
      </motion.div>
    </section>
  );
}
