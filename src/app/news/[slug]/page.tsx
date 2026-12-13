import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Container } from "@/components/container";
import { NEWS } from "@/content/news";
import { SITE_URL } from "@/lib/config";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return NEWS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const p = await params;
  const post = NEWS.find((n) => n.slug === p.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${SITE_URL}/news/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/news/${post.slug}`,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function NewsPost({ params }: { params: Promise<Params> }) {
  const p = await params;
  const post = NEWS.find((n) => n.slug === p.slug);
  if (!post) notFound();

  return (
    <main className="flex-1">
      <PageHeader
        heading={post.title}
        eyebrow={new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
      />
      <Section>
        <Container>
          <article className="mx-auto max-w-3xl">
            <div className="prose prose-lg max-w-none">
              {post.body.split("\n\n").map((para, i) => (
                <p key={i} className="text-lg leading-relaxed">{para}</p>
              ))}
            </div>
            <div className="mt-12">
              <Link href="/news" className="font-display uppercase tracking-wide text-sm underline hover:no-underline">
                &larr; All News
              </Link>
            </div>
          </article>
        </Container>
      </Section>
    </main>
  );
}
