import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { StickyTicketBar } from "../StickyTicketBar";

describe("StickyTicketBar", () => {
  it("renders the event date", async () => {
    const bar = await StickyTicketBar();
    render(bar);
    expect(screen.getByText(/march 19/i)).toBeInTheDocument();
  });

  it("renders a GET TICKETS link pointing to SeatMaxx", async () => {
    const bar = await StickyTicketBar();
    render(bar);
    const link = screen.getByRole("link", { name: /get tickets/i });
    expect(link).toHaveAttribute(
      "href",
      "https://seatmaxx.com/e/lake-havasu-stampede/lake-havasu-stampede-2027-xpz7"
    );
    expect(link).toHaveAttribute("target", "_blank");
  });
});
