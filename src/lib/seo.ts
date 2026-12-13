import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config";

type OgType = "website" | "article";

export type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  type?: OgType;
  image?: string;
  publishedTime?: string;
};

function absolute(path: string) {
  return path.startsWith("http") ? path : `${SITE_URL}${path}`;
}

/**
 * Build a consistent Metadata object per route.
 *
 * Root layout sets metadataBase, site name, Twitter card type, and robots -
 * those fields do not need to be repeated per page. Per-route metadata only
 * needs to set what is unique to the page: title, description, canonical,
 * and overridable openGraph / twitter fields.
 */
export function buildPageMetadata(input: PageMetaInput): Metadata {
  const { title, description, path, type = "website", image, publishedTime } = input;
  const url = absolute(path);
  const images = image ? [{ url: absolute(image) }] : undefined;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type,
      ...(images ? { images } : {}),
      ...(publishedTime && type === "article" ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(images ? { images: images.map((i) => i.url) } : {}),
    },
  };
}
