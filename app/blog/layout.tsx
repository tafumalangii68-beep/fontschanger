import type { ReactNode } from "react";

/**
 * Wraps every page under /blog. The `fc-blog` class lets globals.css centre the headings of
 * blog posts (pages with an article) without touching the blog list or the rest of the site.
 */
export default function BlogLayout({ children }: { children: ReactNode }) {
  return <div className="fc-blog">{children}</div>;
}
