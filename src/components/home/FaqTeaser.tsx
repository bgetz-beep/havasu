import Link from "next/link";
import type { NormalizedFaq } from "@/lib/data";

export function FaqTeaser({ faqs }: { faqs: NormalizedFaq[] }) {
  const items = faqs.slice(0, 5);
  if (items.length === 0) return null;
  return (
    <section id="faq" className="bg-sand py-20 px-6 scroll-mt-24">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
          Common Questions
        </p>
        <h2 className="font-display text-5xl md:text-7xl mt-3 mb-10 uppercase">FAQ</h2>
        <div>
          {items.map((item, i) => (
            <div
              key={item.question}
              className={`py-6 ${i < items.length - 1 ? "border-b-[4px] border-ink" : ""}`}
            >
              <h3 className="font-display text-xl md:text-2xl uppercase text-ink">
                {item.question}
              </h3>
              <p className="font-body text-base mt-3 whitespace-pre-line text-ink/85">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <Link
            href="/faq"
            className="font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-ink pb-1 hover:text-blood hover:border-blood transition-colors"
          >
            See All FAQs
          </Link>
        </div>
      </div>
    </section>
  );
}
