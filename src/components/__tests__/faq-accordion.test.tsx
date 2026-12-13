import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { FaqAccordion } from "../faq-accordion";

const items = [
  { question: "Q1?", answer: "A1" },
  { question: "Q2?", answer: "A2" },
];

describe("FaqAccordion", () => {
  it("renders all questions", () => {
    render(<FaqAccordion items={items} />);
    expect(screen.getByText("Q1?")).toBeInTheDocument();
    expect(screen.getByText("Q2?")).toBeInTheDocument();
  });

  it("expands an answer when its trigger is clicked", async () => {
    const user = userEvent.setup();
    render(<FaqAccordion items={items} />);
    await user.click(screen.getByRole("button", { name: /Q1\?/ }));
    expect(await screen.findByText("A1")).toBeVisible();
  });
});
