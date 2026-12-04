import Link from "next/link";
import { ArrowRight } from "lucide-react";
import NavLinkItem from "@/components/nav/NavLinkItem";
import type { MegaSection as MegaSectionData } from "@/lib/navigation";

/**
 * One category block in a mega menu: a lavender heading bar with a purple icon,
 * an optional "View all" hub link, and the section's links with purple chevrons.
 * Used by the desktop dropdowns and the mobile drawer.
 */
export default function MegaSection({
  section,
  onNavigate,
  columns = 1,
  idPrefix,
}: {
  section: MegaSectionData;
  onNavigate?: () => void;
  /** Split the links into this many columns (the Text Formatting row uses 3 on wide screens). */
  columns?: 1 | 3;
  idPrefix: string;
}) {
  const Icon = section.icon;
  const headingId = `${idPrefix}-${section.id}`;
  return (
    <section aria-labelledby={headingId} className="min-w-0">
      <div className="flex items-center gap-2.5 rounded-xl bg-accent-soft/70 px-3 py-2 dark:bg-accent-soft/50">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-surface text-accent shadow-sm ring-1 ring-accent/15 dark:text-accent-strong">
          <Icon className="size-[1.1rem]" aria-hidden="true" />
        </span>
        <h3 id={headingId} className="min-w-0 flex-1 truncate text-[0.95rem] font-extrabold tracking-tight text-ink">
          {section.label}
        </h3>
        {section.href && (
          <Link
            href={section.href}
            onClick={onNavigate}
            className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-xs font-bold text-accent transition-colors hover:bg-surface dark:text-accent-strong"
          >
            View all
            <span className="sr-only"> {section.label}</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>
      <ul className={`mt-1.5 grid gap-0.5 ${columns === 3 ? "sm:grid-cols-3" : ""}`}>
        {section.links.map((l) => (
          <li key={l.href} className="min-w-0">
            <NavLinkItem link={l} onNavigate={onNavigate} compact />
          </li>
        ))}
      </ul>
    </section>
  );
}
