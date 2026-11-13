import Link from "next/link";
import type { NormalizedScheduleDay } from "@/lib/data";

const DAY_STYLES = [
  { bg: "bg-terracotta", text: "text-cream", border: "border-cream/40" },
  { bg: "bg-turquoise", text: "text-cream", border: "border-cream/40" },
  { bg: "bg-ochre", text: "text-charcoal", border: "border-charcoal/40" },
];

export function SchedulePreview({ scheduleDays }: { scheduleDays: NormalizedScheduleDay[] }) {
  const days = scheduleDays.slice(0, 3);
  return (
    <section id="schedule" className="border-y-2 border-charcoal scroll-mt-20">
      <div className="bg-cream border-b-2 border-charcoal px-6 lg:px-16 py-10">
        <p className="font-body text-sm text-charcoal/70">Three Days</p>
        <h2 className="font-display text-5xl md:text-7xl mt-2 uppercase">
          Schedule
        </h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3">
        {days.map((day, i) => {
          const style = DAY_STYLES[i % DAY_STYLES.length];
          return (
            <div
              key={day.dayLabel}
              className={`${style.bg} ${style.text} p-10 min-h-[320px] ${
                i < days.length - 1
                  ? "border-b-2 lg:border-b-0 lg:border-r-2 border-charcoal"
                  : ""
              }`}
            >
              <p className="font-body text-sm opacity-80">{day.date}</p>
              <h3 className="font-display text-5xl mt-2 uppercase">
                {day.dayLabel}
              </h3>
              <ul className="mt-8 space-y-3">
                {day.items.slice(0, 3).map((item) => (
                  <li
                    key={item.time}
                    className={`flex justify-between gap-4 border-b ${style.border} pb-2`}
                  >
                    <span className="font-body text-sm whitespace-nowrap">
                      {item.time}
                    </span>
                    <span className="font-body text-base text-right">
                      {item.title}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      <div className="bg-cream border-t-2 border-charcoal px-6 py-6 text-center">
        <Link
          href="/schedule"
          className="font-body text-base underline underline-offset-4"
        >
          See full schedule →
        </Link>
      </div>
    </section>
  );
}
