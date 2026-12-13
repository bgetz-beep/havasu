import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { NEWS } from "@/content/news";

const CORE_ROUTES = [
  "",
  "/about",
  "/schedule",
  "/event-info",
  "/faqs",
  "/contact",
  "/press-kit",
  "/sponsors",
  "/news",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const core = CORE_ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  const news = NEWS.map((p) => ({
    url: `${SITE_URL}/news/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  return [...core, ...news];
}
