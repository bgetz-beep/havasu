"use client";

import { motion } from "framer-motion";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { HOME } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;

const grid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

const card = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

export function BeyondTickets({ tone }: { tone?: "default" | "muted" | "primary" } = {}) {
  return (
    <Section tone={tone}>
      <Container>
        <div className="max-w-3xl mb-10 text-center mx-auto">
          <h2 className="font-display text-3xl md:text-5xl tracking-wide uppercase">
            {HOME.beyond.heading}
          </h2>
        </div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={grid}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {HOME.beyond.cards.map((c) => (
            <motion.article
              key={c.title}
              variants={card}
              className="flex flex-col rounded-xl border border-border bg-card p-6 md:p-8 shadow-sm"
            >
              <h3 className="font-display text-2xl md:text-3xl uppercase tracking-wide">
                {c.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {c.body}
              </p>
              <a
                href={c.href}
                {...(c.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="mt-6 inline-flex w-fit items-center rounded-md bg-accent px-5 py-2.5 text-accent-foreground font-display uppercase tracking-wide text-sm shadow-md hover:bg-accent/90 transition"
              >
                {c.cta}
                <span aria-hidden="true" className="ml-2">&rarr;</span>
              </a>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
