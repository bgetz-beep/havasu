"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { HOME } from "@/content/home";

const EASE = [0.22, 1, 0.36, 1] as const;

const grid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

type Card = (typeof HOME.beyond.cards)[number];

export function BeyondTickets({ tone }: { tone?: "default" | "muted" | "primary" } = {}) {
  const [openKey, setOpenKey] = useState<string | null>(null);
  const openCard = HOME.beyond.cards.find((c) => c.key === openKey) ?? null;

  return (
    <Section tone={tone}>
      <Container>
        <div className="max-w-3xl mb-10 text-center mx-auto">
          <h2 className="font-display text-3xl md:text-5xl tracking-wide uppercase">
            {HOME.beyond.heading}
          </h2>
          <p className="mt-3 text-sm uppercase tracking-widest text-muted-foreground">
            Tap a card to read the details
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={grid}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {HOME.beyond.cards.map((c) => {
            const ctaInternal = !c.cta.external && c.cta.href.startsWith("/");
            return (
              <motion.article
                key={c.key}
                variants={cardVariant}
                className="group flex flex-col rounded-xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  type="button"
                  onClick={() => setOpenKey(c.key)}
                  className="text-left flex flex-col flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.image}
                      alt={c.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col flex-1 p-5 md:p-6">
                    <h3 className="font-display text-xl md:text-2xl uppercase tracking-wide">
                      {c.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {c.teaser}
                    </p>
                    <span className="mt-5 inline-flex items-center font-display uppercase tracking-widest text-xs text-accent">
                      Read more
                      <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </span>
                  </div>
                </button>
                <div className="px-5 md:px-6 pb-5 md:pb-6">
                  {ctaInternal ? (
                    <Link
                      href={c.cta.href}
                      className="inline-flex w-full justify-center items-center rounded-md bg-accent px-5 py-3 text-accent-foreground font-display uppercase tracking-widest text-sm shadow-sm hover:bg-accent/90 transition"
                    >
                      {c.cta.label}
                      <span aria-hidden="true" className="ml-2">&rarr;</span>
                    </Link>
                  ) : (
                    <a
                      href={c.cta.href}
                      {...(c.cta.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="inline-flex w-full justify-center items-center rounded-md bg-accent px-5 py-3 text-accent-foreground font-display uppercase tracking-widest text-sm shadow-sm hover:bg-accent/90 transition"
                    >
                      {c.cta.label}
                      <span aria-hidden="true" className="ml-2">&rarr;</span>
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </Container>

      <Dialog open={openCard !== null} onOpenChange={(o) => !o && setOpenKey(null)}>
        {openCard && <CardDialogContent card={openCard} />}
      </Dialog>
    </Section>
  );
}

function CardDialogContent({ card }: { card: Card }) {
  const d = card.details;
  const ctaInternal = !card.cta.external && card.cta.href.startsWith("/");
  return (
    <DialogContent
      className="flex flex-col gap-0 p-0 bg-card overflow-hidden w-[calc(100vw-1rem)] sm:w-auto sm:max-w-xl md:max-w-2xl lg:max-w-3xl max-h-[calc(100vh-1rem)] sm:max-h-[90vh]"
      showCloseButton
    >
      <div className="relative shrink-0 aspect-[16/9] sm:aspect-[21/9] bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={card.image}
          alt={card.imageAlt}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6 md:p-8 space-y-5">
        <DialogTitle className="font-display text-2xl md:text-3xl uppercase tracking-wide">
          {card.title}
        </DialogTitle>
        {d.paragraphs && d.paragraphs.length > 0 && (
          <>
            <DialogDescription className="text-base leading-relaxed text-foreground">
              {d.paragraphs[0]}
            </DialogDescription>
            {d.paragraphs.slice(1).map((p, i) => (
              <p key={i} className="text-base leading-relaxed">
                {p}
              </p>
            ))}
          </>
        )}
        {d.bullets && (
          <ul className="list-disc pl-5 space-y-2 text-base leading-relaxed">
            {d.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        )}
        {d.schedule && (
          <div className="rounded-md border border-border bg-muted/40 p-4">
            <p className="font-display uppercase tracking-widest text-xs text-muted-foreground">
              2027 Performance Schedule
            </p>
            <ul className="mt-2 space-y-1 text-sm">
              {d.schedule.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>
        )}
        {d.cost && (
          <p className="font-display uppercase tracking-wide text-base text-accent">
            {d.cost}
          </p>
        )}
        {d.contact && (
          <p className="text-base leading-relaxed">
            {d.contact.includes("info@havasustampede.com") ? (
              <>
                {d.contact.split("info@havasustampede.com")[0]}
                <a
                  href="mailto:info@havasustampede.com"
                  className="underline hover:no-underline"
                >
                  info@havasustampede.com
                </a>
                {d.contact.split("info@havasustampede.com")[1]}
              </>
            ) : (
              d.contact
            )}
          </p>
        )}
        <div className="pt-2">
          {ctaInternal ? (
            <Link
              href={card.cta.href}
              className="inline-flex items-center rounded-md bg-accent px-6 py-3 text-accent-foreground font-display uppercase tracking-wide text-sm shadow-md hover:bg-accent/90 transition"
            >
              {card.cta.label}
              <span aria-hidden="true" className="ml-2">&rarr;</span>
            </Link>
          ) : (
            <a
              href={card.cta.href}
              {...(card.cta.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="inline-flex items-center rounded-md bg-accent px-6 py-3 text-accent-foreground font-display uppercase tracking-wide text-sm shadow-md hover:bg-accent/90 transition"
            >
              {card.cta.label}
              <span aria-hidden="true" className="ml-2">&rarr;</span>
            </a>
          )}
        </div>
      </div>
    </DialogContent>
  );
}
