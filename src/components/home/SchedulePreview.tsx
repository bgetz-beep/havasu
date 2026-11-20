import Link from "next/link";
import type { NormalizedScheduleDay } from "@/lib/data";

function pickTime(items: NormalizedScheduleDay["items"], match: RegExp): string | null {
  const found = items.find((it) => match.test(it.title));
  return found?.time ?? null;
}

export function SchedulePreview({ scheduleDays }: { scheduleDays: NormalizedScheduleDay[] }) {
  const days = scheduleDays.slice(0, 3);
  return (
    <section id="schedule" className="bg-sand scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-12 pt-20 pb-6">
        <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
          Three Nights
        </p>
        <h2 className="font-display text-5xl md:text-7xl mt-3 uppercase">Schedule</h2>
      </div>
      <div className="max-w-6xl mx-auto px-6 lg:px-12 pb-20">
        {days.map((day, i) => {
          const gates = pickTime(day.items, /gates/i);
          const rodeo = pickTime(day.items, /rodeo|performance/i);
          const short = day.dayLabel.slice(0, 3);
          return (
            <div
              key={day.dayLabel}
              className={`grid grid-cols-[120px_1fr] md:grid-cols-[200px_1fr] gap-6 md:gap-12 items-center py-10 ${
                i < days.length - 1 ? "border-b-[8px] border-ink" : ""
              }`}
            >
              <div>
                <p className="font-display text-blood uppercase leading-none text-[clamp(3.5rem,8vw,6rem)]">
                  {short}
                </p>
                <p className="font-mono text-[11px] tracking-[0.2em] text-ink/60 uppercase mt-2">
                  {day.date}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10">
                {gates && (
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
                      Gates
                    </p>
                    <p className="font-display text-2xl md:text-4xl uppercase mt-1">{gates}</p>
                  </div>
                )}
                {rodeo && (
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
                      Rodeo
                    </p>
                    <p className="font-display text-2xl md:text-4xl uppercase mt-1">{rodeo}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="bg-ink text-bone text-center py-6">
        <Link
          href="/schedule"
          className="font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-bone pb-1"
        >
          See Full Schedule
        </Link>
      </div>
    </section>
  );
}
