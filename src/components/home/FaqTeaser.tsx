import Link from "next/link";
import type { NormalizedFaq } from "@/lib/data";

export function FaqTeaser({ faqs }: { faqs: NormalizedFaq[] }) {
  const items = faqs.slice(0, 5);
  if (items.length === 0) return null;
  return (
    <section id="faq" className="bg-cream border-b-2 border-charcoal py-20 px-6 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <p className="font-body text-sm text-charcoal/70">Common Questions</p>
        <h2 className="font-display text-5xl md:text-7xl mt-2 mb-12 uppercase">FAQ</h2>
        <div className="divide-y-2 divide-charcoal border-y-2 border-charcoal">
          {items.map((item) => (
            <details key={item.question} className="group py-6">
              <summary className="flex justify-between items-start cursor-pointer list-none">
                <span className="font-body text-lg md:text-xl font-semibold flex-1 pr-6">
                  {item.question}
                </span>
                <span className="font-display text-3xl group-open:rotate-45 transition-transform leading-none">
                  +
                </span>
              </summary>
              <p className="font-body text-base mt-4 pr-10 whitespace-pre-line">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/faq"
            className="font-body text-base underline underline-offset-4"
          >
            See all FAQs →
          </Link>
        </div>
      </div>
    </section>
  );
}
