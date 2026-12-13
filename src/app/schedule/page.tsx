import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { ScheduleDayCard } from "@/components/schedule-day";
import { AddToCalendar } from "@/components/add-to-calendar";
import { DirectionsButton } from "@/components/directions-button";
import { SCHEDULE } from "@/content/schedule";

export const metadata = { title: `${SCHEDULE.heading} | Lake Havasu Stampede` };

export default function SchedulePage() {
  const firstPerf = SCHEDULE.days[0].items.find((i) => i.startIso && i.endIso);
  const lastPerf = [...SCHEDULE.days[SCHEDULE.days.length - 1].items]
    .reverse()
    .find((i) => i.startIso && i.endIso);
  const weekendEvent =
    firstPerf?.startIso && lastPerf?.endIso
      ? {
          title: "Lake Havasu Stampede Weekend",
          description:
            "Three performances of PRCA rodeo in Lake Havasu City, Arizona. March 19, 20, and 21, 2027.",
          location: firstPerf.location,
          startIso: firstPerf.startIso,
          endIso: lastPerf.endIso,
        }
      : null;

  return (
    <main className="flex-1">
      <PageHeader heading={SCHEDULE.heading} lede={SCHEDULE.lede} />
      <Section variant="fade-up">
        <Container>
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {weekendEvent && (
              <AddToCalendar event={weekendEvent} label="Add Stampede Weekend to Calendar" />
            )}
            <DirectionsButton />
          </div>
          <div className="grid gap-16 md:gap-20">
            {SCHEDULE.days.map((day) => (
              <ScheduleDayCard key={day.date} day={day} />
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
}
