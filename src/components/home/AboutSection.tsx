import Link from "next/link";

export function AboutSection() {
  return (
    <section id="about" className="bg-bone py-20 px-6 scroll-mt-24">
      <div className="max-w-3xl mx-auto">
        <p className="font-mono text-[11px] tracking-[0.3em] text-ink/60 uppercase">
          About the Stampede
        </p>
        <h2 className="font-display text-5xl md:text-7xl mt-3 mb-8 uppercase">
          Three nights of PRCA rodeo in the desert
        </h2>
        <div className="font-body text-lg leading-relaxed space-y-5 text-ink/90">
          <p>
            The Havasu Stampede is a PRCA-sanctioned professional rodeo held
            each spring in Lake Havasu City, Arizona. Launched by local rodeo
            volunteers, the Stampede draws top cowboys and cowgirls from across
            the western United States.
          </p>
          <p>
            Proceeds support youth rodeo programs and the Lake Havasu community.
          </p>
        </div>
        <Link
          href="/about"
          className="inline-block mt-8 font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-ink pb-1 hover:text-blood hover:border-blood transition-colors"
        >
          Read More
        </Link>
      </div>
    </section>
  );
}
