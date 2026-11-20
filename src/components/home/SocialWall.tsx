import Image from "next/image";
import type { SocialPost } from "@/lib/social/types";
import type { NormalizedContact } from "@/lib/data";
import { ExternalLink } from "@/components/primitives/ExternalLink";

export function SocialWall({
  posts,
  contact,
}: {
  posts: SocialPost[];
  contact: NormalizedContact;
}) {
  if (posts.length === 0) {
    return (
      <section id="social" className="bg-ink text-bone py-20 px-6 scroll-mt-24">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-mono text-[11px] tracking-[0.3em] text-bone/60 uppercase">
            @LakeHavasuStampede
          </p>
          <h2 className="font-display text-5xl md:text-7xl mt-3 mb-10 uppercase">
            Follow the Chase
          </h2>
          <div className="flex justify-center gap-8">
            <ExternalLink
              href={contact.facebookUrl}
              className="font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-bone pb-1"
            >
              Facebook
            </ExternalLink>
            <ExternalLink
              href={contact.instagramUrl}
              className="font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-bone pb-1"
            >
              Instagram
            </ExternalLink>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="social" className="bg-ink text-bone py-20 px-6 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-[11px] tracking-[0.3em] text-bone/60 uppercase">
          @LakeHavasuStampede
        </p>
        <h2 className="font-display text-5xl md:text-7xl mt-3 mb-12 uppercase">
          Follow the Chase
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.slice(0, 3).map((post) => (
            <a
              key={post.id}
              href={post.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              {post.imageUrl && (
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={post.imageUrl}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
              )}
              <p className="font-mono text-[11px] tracking-[0.2em] text-bone/60 uppercase mt-4">
                {post.source}
              </p>
              <p className="font-body text-sm mt-2 line-clamp-4 text-bone/90">
                {post.text}
              </p>
            </a>
          ))}
        </div>
        <div className="mt-12 text-center">
          <ExternalLink
            href={contact.instagramUrl}
            className="font-mono text-xs tracking-[0.2em] uppercase border-b-2 border-bone pb-1"
          >
            Follow the Chase <span aria-hidden="true">-&gt;</span>
          </ExternalLink>
        </div>
      </div>
    </section>
  );
}
