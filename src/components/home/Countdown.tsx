"use client";
import { useEffect, useState } from "react";
import { getTimeUntil } from "@/lib/countdown";

const ZERO = { days: 0, hours: 0, minutes: 0, seconds: 0 };

export function Countdown({
  targetIso,
  ticketsUrl,
}: {
  targetIso: string;
  ticketsUrl: string;
}) {
  const [time, setTime] = useState(ZERO);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const target = new Date(targetIso);
    setTime(getTimeUntil(target, new Date()));
    setMounted(true);
    const id = setInterval(() => setTime(getTimeUntil(target, new Date())), 1000);
    return () => clearInterval(id);
  }, [targetIso]);

  const pad = (n: number) => n.toString().padStart(2, "0");
  const cells: Array<[string, string | number]> = [
    ["Days", time.days],
    ["Hours", pad(time.hours)],
    ["Mins", pad(time.minutes)],
    ["Secs", pad(time.seconds)],
  ];

  return (
    <section id="tickets" className="bg-ink text-bone py-24 px-6 scroll-mt-24">
      <div className="max-w-5xl mx-auto text-center">
        <div className="grid grid-cols-4 gap-4 md:gap-8">
          {cells.map(([label, value]) => (
            <div key={label}>
              <div className="font-display text-blood tabular-nums leading-[0.85] text-[clamp(3.5rem,14vw,14rem)]">
                {mounted ? value : "--"}
              </div>
              <div className="font-mono text-[11px] md:text-sm tracking-[0.2em] text-bone/70 uppercase mt-3">
                {label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <p className="font-mono text-[11px] md:text-sm tracking-[0.3em] text-bone/70 uppercase">
            Until Opening Night
          </p>
          <p className="font-display text-2xl md:text-3xl uppercase mt-2 text-bone">
            March 19, 2027
          </p>
        </div>

        <div className="mt-12">
          <a
            href={ticketsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blood text-bone font-display text-lg md:text-xl uppercase px-10 py-5 hover:bg-bone hover:text-ink transition-colors"
          >
            Get Tickets via SeatMaxx <span aria-hidden="true">-&gt;</span>
          </a>
          <p className="font-mono text-[10px] tracking-[0.2em] text-bone/50 uppercase mt-4">
            Tickets via SeatMaxx
          </p>
        </div>
      </div>
    </section>
  );
}
