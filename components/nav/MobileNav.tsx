"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, LayoutGrid, Menu, Shuffle, X, type LucideIcon } from "lucide-react";
import AuthorProfile from "@/components/AuthorProfile";
import MegaSection from "@/components/nav/MegaSection";
import { FONTS_MENU, HEADER_LINKS, TEXT_TOOLS_MENU, isCurrent, type MegaSection as MegaSectionData } from "@/lib/navigation";

const plainLink = "block rounded-2xl border border-line bg-surface px-4 py-3.5 font-bold text-ink hover:bg-accent-soft";

/** A collapsible menu (Fonts or Text Tools) showing every category and link. Two columns on tablets. */
function Accordion({
  icon: Icon,
  title,
  sections,
  onNavigate,
  idPrefix,
}: {
  icon: LucideIcon;
  title: string;
  sections: MegaSectionData[];
  onNavigate: () => void;
  idPrefix: string;
}) {
  return (
    <details className="group rounded-2xl border border-line bg-surface">
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-2xl px-4 py-3.5 font-bold text-ink [&::-webkit-details-marker]:hidden">
        <span className="grid size-8 place-items-center rounded-lg bg-accent-soft">
          <Icon className="size-4 text-accent dark:text-accent-strong" aria-hidden="true" />
        </span>
        <span className="flex-1">{title}</span>
        <ChevronDown className="size-5 text-muted transition-transform group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="grid gap-4 px-3 pb-4 pt-1 sm:grid-cols-2">
        {sections.map((s) => (
          <MegaSection key={s.id} section={s} onNavigate={onNavigate} idPrefix={idPrefix} />
        ))}
      </div>
    </details>
  );
}

/** Hamburger drawer below xl: Home, Fonts and Text Tools as accordions, then the plain links. */
export default function MobileNav({ search }: { search: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const baseId = useId();
  const close = () => setOpen(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const t = TEXT_TOOLS_MENU;

  return (
    <>
      <button
        type="button"
        className="order-last grid size-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 xl:hidden"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
      </button>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fc-menu-panel absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-4.5rem)] overflow-y-auto overflow-x-hidden border-b border-line bg-paper shadow-[var(--shadow-card)] xl:hidden"
        >
          <div className="mx-auto max-w-3xl space-y-2.5 px-4 py-4">
            <div className="flex items-center justify-between gap-3">
              {/* On phones the header has no room for the author, so it sits at the top of the menu. */}
              <AuthorProfile className="flex sm:hidden" nameFrom="always" />
              <div className="ml-auto">{search}</div>
            </div>
            <Link href="/" onClick={close} aria-current={pathname === "/" ? "page" : undefined} className={plainLink}>
              Home
            </Link>
            <Accordion icon={LayoutGrid} title="Fonts" sections={FONTS_MENU} onNavigate={close} idPrefix={`${baseId}-fonts`} />
            <Accordion
              icon={Shuffle}
              title="Text Tools"
              sections={[t.generators, t.utilities, t.formatting]}
              onNavigate={close}
              idPrefix={`${baseId}-tools`}
            />
            {HEADER_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={close}
                aria-current={isCurrent(pathname, l.href) ? "page" : undefined}
                className={plainLink}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}
