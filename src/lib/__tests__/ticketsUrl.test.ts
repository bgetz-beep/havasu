import { describe, it, expect } from "vitest";
import { getSiteData } from "../data";
import { NAV_ITEMS } from "../nav";

const SEATMAXX_URL = "https://seatmaxx.com/e/lake-havasu-stampede/lake-havasu-stampede-2027-xpz7";

describe("tickets URL", () => {
  it("getSiteData returns SeatMaxx URL by default", async () => {
    const data = await getSiteData();
    expect(data.links.ticketsUrl).toBe(SEATMAXX_URL);
  });

  it("NAV_ITEMS Tickets entry points to SeatMaxx", () => {
    const tickets = NAV_ITEMS.find((n) => n.label === "Tickets");
    expect(tickets).toBeDefined();
    expect(tickets?.href).toBe(SEATMAXX_URL);
  });
});
