import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "../Hero";
import type { NormalizedEvent, NormalizedHero } from "@/lib/data";

const event: NormalizedEvent = {
  dateDisplay: "March 19-21, 2027",
  startDate: "2027-03-19",
  endDate: "2027-03-21",
  venue: {
    name: "Lake Havasu Rough Riders Arena",
    address: "",
    directionsUrl: "",
  },
  prcaSanctioned: true,
};

const hero: NormalizedHero = {
  src: "/images/hero.avif",
  alt: "Rider at the Lake Havasu Stampede",
  headline: "LAKE HAVASU\nSTAMPEDE",
};

describe("Hero", () => {
  it("renders the headline, date, and venue", () => {
    render(<Hero event={event} hero={hero} />);
    expect(screen.getByRole("heading", { name: /lake havasu/i })).toBeInTheDocument();
    expect(screen.getByText(/march 19-21, 2027/i)).toBeInTheDocument();
    expect(screen.getByText(/lake havasu rough riders arena/i)).toBeInTheDocument();
  });

  it("renders a primary Get Tickets CTA", () => {
    render(<Hero event={event} hero={hero} />);
    expect(screen.getByRole("link", { name: /get tickets/i })).toBeInTheDocument();
  });

  it("renders a secondary See Schedule link", () => {
    render(<Hero event={event} hero={hero} />);
    expect(screen.getByRole("link", { name: /see the schedule/i })).toBeInTheDocument();
  });

  it("renders the PRCA sanctioned eyebrow", () => {
    render(<Hero event={event} hero={hero} />);
    expect(screen.getByText(/prca sanctioned rodeo/i)).toBeInTheDocument();
  });
});
