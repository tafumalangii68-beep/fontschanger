import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/data/blog";
import { LANDING_SECTIONS } from "@/data/landing";
import { fontPages } from "@/data/font-pages";
import { TEXT_TOOLS, TEXT_TOOLS_BASE } from "@/data/text-tools";
import { absoluteUrl } from "@/lib/site-config";

export const dynamic = "force-static";

/** Only canonical, indexable pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const core: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/fonts", priority: 0.8 },
    { path: "/text-decorator", priority: 0.7 },
    { path: TEXT_TOOLS_BASE, priority: 0.7 },
    { path: "/blog", priority: 0.6 },
    { path: "/faq", priority: 0.6 },
    { path: "/about", priority: 0.4 },
    { path: "/contact", priority: 0.3 },
    { path: "/privacy-policy", priority: 0.2 },
    { path: "/terms-and-conditions", priority: 0.2 },
    { path: "/cookie-policy", priority: 0.2 },
    { path: "/disclaimer", priority: 0.2 },
  ];
  return [
    ...core.map((c) => ({ url: absoluteUrl(c.path), priority: c.priority })),
    ...fontPages.map((p) => ({ url: absoluteUrl(`/fonts/${p.slug}`), priority: 0.8 })),
    ...TEXT_TOOLS.map((t) => ({ url: absoluteUrl(`${TEXT_TOOLS_BASE}/${t.slug}`), priority: 0.7 })),
    ...BLOG_POSTS.map((p) => ({
      url: absoluteUrl(`/blog/${p.slug}`),
      lastModified: p.updated ?? p.published,
      priority: 0.6,
      // Cover and share images, so they can show up in Google Images.
      images: [p.cover && absoluteUrl(p.cover.src), p.shareImage && absoluteUrl(p.shareImage)].filter((u): u is string => Boolean(u)),
    })),
    ...LANDING_SECTIONS.flatMap((s) => [
      { url: absoluteUrl(s.basePath), priority: 0.7 },
      ...s.pages.map((p) => ({ url: absoluteUrl(`${s.basePath}/${p.slug}`), priority: 0.7 })),
    ]),
  ];
}
