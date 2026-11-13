import Link from "next/link";

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-sand border-b-2 border-charcoal py-20 px-6 scroll-mt-20"
    >
      <div className="max-w-3xl mx-auto">
        <p className="font-body text-sm text-charcoal/70">Our Story</p>
        <h2 className="font-display text-5xl md:text-7xl mt-2 mb-8 uppercase">
          About the Stampede
        </h2>
        <div className="font-body text-lg space-y-5">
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
          className="inline-block mt-8 font-body text-base underline underline-offset-4"
        >
          Read more →
        </Link>
      </div>
    </section>
  );
}
