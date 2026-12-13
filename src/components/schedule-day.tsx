"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ScheduleDay } from "@/lib/types";
import { AddToCalendar } from "@/components/add-to-calendar";

const EASE = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const row = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.55, ease: EASE } },
};

const headingVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export function ScheduleDayCard({ day }: { day: ScheduleDay }) {
  const perf = day.items.find((i) => i.startIso && i.endIso);
  const calendarEvent =
    perf?.startIso && perf?.endIso
      ? {
          title: `${perf.event} - Lake Havasu Stampede`,
          description: perf.description ?? "Lake Havasu Stampede PRCA Rodeo",
          location: perf.location,
          startIso: perf.startIso,
          endIso: perf.endIso,
        }
      : null;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={container}
    >
      <motion.div
        variants={headingVariant}
        className="flex flex-wrap items-center justify-between gap-4"
      >
        <h2 className="font-display text-3xl md:text-4xl uppercase tracking-wide">
          {day.label}
        </h2>
        {calendarEvent && <AddToCalendar event={calendarEvent} />}
      </motion.div>
      <ul className="mt-6 divide-y divide-border">
        {day.items.map((item, i) => (
          <motion.li
            key={i}
            variants={row}
            className="py-4 flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6"
          >
            <span className="font-display text-xl text-accent md:w-32">
              {item.time}
            </span>
            <div className="flex-1">
              <p className="text-lg font-medium">{item.event}</p>
              {item.location && (
                <p className="text-sm text-muted-foreground">{item.location}</p>
              )}
            </div>
            {item.ticketsUrl && (
              <Link
                href={item.ticketsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-md bg-accent px-4 py-2 text-accent-foreground font-display uppercase tracking-wide text-sm"
              >
                Tickets
                <span aria-hidden="true" className="ml-2">&rarr;</span>
              </Link>
            )}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
