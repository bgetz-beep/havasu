import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Countdown } from "../Countdown";

describe("Countdown + Tickets fused block", () => {
  it("renders four countdown labels", () => {
    render(<Countdown targetIso="2027-03-19T18:00:00-07:00" ticketsUrl="https://example.com" />);
    expect(screen.getByText(/days/i)).toBeInTheDocument();
    expect(screen.getByText(/hours/i)).toBeInTheDocument();
    expect(screen.getByText(/mins/i)).toBeInTheDocument();
    expect(screen.getByText(/secs/i)).toBeInTheDocument();
  });

  it("renders a GET TICKETS link", () => {
    render(<Countdown targetIso="2027-03-19T18:00:00-07:00" ticketsUrl="https://seatmaxx.example/x" />);
    const link = screen.getByRole("link", { name: /get tickets/i });
    expect(link).toHaveAttribute("href", "https://seatmaxx.example/x");
  });

  it("section has id tickets for Hero anchor", () => {
    const { container } = render(
      <Countdown targetIso="2027-03-19T18:00:00-07:00" ticketsUrl="https://example.com" />
    );
    expect(container.querySelector("section#tickets")).not.toBeNull();
  });
});
