import type { FaqItem } from "@/lib/types";

export const FAQS: { heading: string; lede: string; items: FaqItem[] } = {
  heading: "Frequently Asked Questions",
  lede: "Answers to the questions we hear most often.",
  items: [
    {
      question: "When is the Lake Havasu Stampede?",
      answer:
        "Friday March 19, Saturday March 20, and Sunday March 21, 2027. Friday and Saturday performances begin at 7:00 PM. Sunday begins at 3:00 PM.",
    },
    {
      question: "What time do gates open?",
      answer: "Gates open two hours before each performance.",
    },
    {
      question: "Where can I buy tickets?",
      answer:
        "Tickets are sold through our ticketing partner SeatMaxx. Each performance has its own ticket link on the schedule page.",
    },
    {
      question: "Is the rodeo PRCA-sanctioned?",
      answer:
        "Yes. The Lake Havasu Stampede is sanctioned by the Professional Rodeo Cowboys Association. Barrel racing is sanctioned by the WPRA.",
    },
    {
      question: "Can I bring a cooler or outside food?",
      answer:
        "Outside food, drinks, and coolers are not permitted. Food trucks and a beverage booth are on-site.",
    },
    {
      question: "Is there ADA-accessible seating?",
      answer:
        "Yes. Please contact event staff on arrival for assistance locating accessible viewing.",
    },
    {
      question: "Are pets allowed?",
      answer: "Pets are not permitted. Service animals are welcome.",
    },
  ],
};
