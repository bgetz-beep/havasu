export type CalendarEvent = {
  title: string;
  description?: string;
  location?: string;
  startIso: string;
  endIso: string;
};

const stamp = (iso: string) =>
  iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export function googleUrl(e: CalendarEvent): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${stamp(e.startIso)}/${stamp(e.endIso)}`,
    details: e.description ?? "",
    location: e.location ?? "",
  });
  return `https://www.google.com/calendar/render?${params.toString()}`;
}

export function outlookUrl(e: CalendarEvent): string {
  const params = new URLSearchParams({
    path: "/calendar/action/compose",
    rru: "addevent",
    subject: e.title,
    body: e.description ?? "",
    location: e.location ?? "",
    startdt: e.startIso,
    enddt: e.endIso,
  });
  return `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
}

export function yahooUrl(e: CalendarEvent): string {
  const params = new URLSearchParams({
    v: "60",
    title: e.title,
    st: stamp(e.startIso),
    et: stamp(e.endIso),
    desc: e.description ?? "",
    in_loc: e.location ?? "",
  });
  return `https://calendar.yahoo.com/?${params.toString()}`;
}

export function icsContent(e: CalendarEvent): string {
  const uid = `${stamp(e.startIso)}-${e.title.replace(/[^a-z0-9]/gi, "")}@havasustampede.com`;
  const now = stamp(new Date().toISOString());
  const escape = (s: string) =>
    s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Lake Havasu Stampede//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${now}`,
    `DTSTART:${stamp(e.startIso)}`,
    `DTEND:${stamp(e.endIso)}`,
    `SUMMARY:${escape(e.title)}`,
    e.description ? `DESCRIPTION:${escape(e.description)}` : "",
    e.location ? `LOCATION:${escape(e.location)}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ].filter(Boolean);
  return lines.join("\r\n");
}
