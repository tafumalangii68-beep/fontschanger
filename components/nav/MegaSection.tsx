import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { MegaSection as MegaSectionData } from "@/lib/navigation";

/**
 * One category block in a mega menu, styled after the design reference: a lavender
 * heading bar with a purple icon, then links with a purple chevron on each side.
 * Used by the desktop dropdowns and the mobile drawer.
 */
export default function MegaSection({
  section,
  onNavigate,
  idPrefix,
}: {
  section: MegaSectionData;
  onNavigate?: () => void;
  idPrefix: string;
}) {
  const Icon = section.icon;
  const headingId = `${idPrefix}-${section.id}`;
  return (
    <section aria-labelledby={headingId} className="min-w-0">
      <div className="flex items-center gap-3 rounded-2xl bg-accent-soft/80 px-3.5 py-2.5 dark:bg-accent-soft/60">
        <Icon className="size-6 shrink-0 text-accent dark:text-accent-strong" strokeWidth={2.25} aria-hidden="true" />
        <h3 id={headingId} className="min-w-0 truncate text-[1.02rem] font-extrabold tracking-tight text-ink">
          {section.label}
        </h3>
      </div>
      <ul className="mt-2 space-y-0.5">
        {section.links.map((l) => (
          <li key={l.href} className="min-w-0">
            <Link
              href={l.href}
              onClick={onNavigate}
              className="group flex items-center gap-2.5 rounded-xl px-2.5 py-[0.45rem] text-[0.95rem] font-medium text-ink transition-colors hover:bg-accent-soft/70 hover:text-accent focus-visible:bg-accent-soft/70 dark:hover:text-accent-strong"
            >
              <ChevronRight className="size-4 shrink-0 text-accent dark:text-accent-strong" strokeWidth={2.5} aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate">{l.label}</span>
              <ChevronRight
                className="size-4 shrink-0 text-accent/80 transition-transform group-hover:translate-x-0.5 dark:text-accent-strong/80"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
