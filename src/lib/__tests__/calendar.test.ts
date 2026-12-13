import { describe, it, expect } from "vitest";
import { googleUrl, outlookUrl, yahooUrl, icsContent } from "../calendar";

const sample = {
  title: "Friday Rodeo",
  description: "Opening night",
  location: "Lake Havasu City, AZ",
  startIso: "2027-03-20T02:00:00Z",
  endIso: "2027-03-20T05:00:00Z",
};

describe("calendar helpers", () => {
  it("googleUrl encodes dates in stripped ISO format", () => {
    const url = googleUrl(sample);
    expect(url).toContain("action=TEMPLATE");
    expect(url).toContain("dates=20270320T020000Z%2F20270320T050000Z");
    expect(url).toContain("text=Friday+Rodeo");
  });

  it("outlookUrl includes subject, startdt, enddt", () => {
    const url = outlookUrl(sample);
    expect(url).toContain("subject=Friday+Rodeo");
    expect(url).toContain("startdt=2027-03-20T02%3A00%3A00Z");
    expect(url).toContain("enddt=2027-03-20T05%3A00%3A00Z");
  });

  it("yahooUrl includes stripped ISO dates", () => {
    const url = yahooUrl(sample);
    expect(url).toContain("st=20270320T020000Z");
    expect(url).toContain("et=20270320T050000Z");
  });

  it("icsContent emits havasustampede.com UID and LHS PRODID", () => {
    const ics = icsContent(sample);
    expect(ics).toContain("PRODID:-//Lake Havasu Stampede//EN");
    expect(ics).toMatch(/UID:20270320T020000Z-FridayRodeo@havasustampede\.com/);
    expect(ics).toContain("SUMMARY:Friday Rodeo");
    expect(ics).toContain("DESCRIPTION:Opening night");
  });

  it("icsContent escapes commas and semicolons in description", () => {
    const ics = icsContent({ ...sample, description: "Bull, bronc; barrel" });
    expect(ics).toContain("DESCRIPTION:Bull\\, bronc\\; barrel");
  });
});
