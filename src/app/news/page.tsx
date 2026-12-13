import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { NEWS } from "@/content/news";
import { SITE } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "News and Updates · Lake Havasu Stampede",
  description:
    "Ticket releases, performer lineups, and event-day updates for the Lake Havasu Stampede 2027 weekend.",
  path: "/news",
});

export default function Page() {
  const sorted = [...NEWS].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <main className="flex-1">
      <PageHeader
        heading="News and Updates"
        lede={`Ticket releases, lineup announcements, and event updates for ${SITE.eventDates}.`}
      />
      <Section>
        <Container>
          <div className="mx-auto max-w-3xl space-y-10">
            {sorted.length === 0 ? (
              <p className="text-lg text-muted-foreground text-center">
                No news yet. Check back soon for ticket releases and announcements.
              </p>
            ) : (
              sorted.map((post) => (
                <article key={post.slug} className="border-b border-border pb-10 last:border-0">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">
                    {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                  </p>
                  <h2 className="mt-2 font-display text-3xl md:text-4xl uppercase tracking-wide">
                    <Link href={`/news/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed">{post.excerpt}</p>
                  <Link
                    href={`/news/${post.slug}`}
                    className="mt-4 inline-block font-display uppercase tracking-wide text-sm underline hover:no-underline"
                  >
                    Read More
                  </Link>
                </article>
              ))
            )}
          </div>
        </Container>
      </Section>
    </main>
  );
}
