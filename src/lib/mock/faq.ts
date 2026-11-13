export type Faq = { question: string; answer: string; category: string };

export const mockFaq: Faq[] = [
  {
    question: "What time do gates open?",
    answer: "Gates open two hours before each performance: 5:00 PM Friday, 5:00 PM Saturday, and 1:00 PM Sunday.",
    category: "Logistics",
  },
  {
    question: "Can I bring my own food?",
    answer:
      "Outside food and sealed water bottles are welcome. No glass containers.",
    category: "Policies",
  },
  {
    question: "Is parking free?",
    answer:
      "General parking is free. Preferred parking passes are available on request.",
    category: "Logistics",
  },
  {
    question: "Is this event kid-friendly?",
    answer:
      "Absolutely. The rodeo is a family-friendly event with activities throughout the weekend.",
    category: "Kids",
  },
  {
    question: "What if it rains?",
    answer:
      "The event runs rain or shine. Refunds are only issued if the committee cancels.",
    category: "Policies",
  },
  {
    question: "Where is the venue?",
    answer:
      "Lake Havasu Rodeo Grounds in Lake Havasu City, Arizona. See the Contact page for directions.",
    category: "Logistics",
  },
];
