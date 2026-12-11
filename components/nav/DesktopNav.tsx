"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, House } from "lucide-react";
import MegaSection from "@/components/nav/MegaSection";
import { FONTS_MENU, HEADER_LINKS, TEXT_TOOLS_MENU, isCurrent } from "@/lib/navigation";

type MenuId = "fonts" | "tools";

const topLink =
  "inline-flex items-center gap-1 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-[0.95rem] font-semibold transition-colors";

/** Purple pill: the current page and open menus always, every other item on hover. */
const pillOn =
  "bg-gradient-to-r from-[#7c3aed] to-[#a855f7] text-white shadow-[0_8px_20px_-8px_rgb(168_85_247/0.9)]";
const pillOff =
  "text-white/85 hover:bg-gradient-to-r hover:from-[#6d28d9] hover:to-[#9333ea] hover:text-white hover:shadow-[0_8px_20px_-10px_rgb(168_85_247/0.9)]";

/**
 * Home link: the same purple pill colours, kept crisp (no glow shadow). The gradient sits in a
 * ::before layer so it can fade over 200ms; the text stays a separate, unblurred layer on top.
 */
const homePill =
  "relative isolate duration-200 before:absolute before:inset-0 before:-z-10 before:rounded-xl before:bg-gradient-to-r before:transition-opacity before:duration-200 before:content-['']";
const homeOn = `${homePill} text-white before:from-[#7c3aed] before:to-[#a855f7] before:opacity-100`;
const homeOff = `${homePill} text-white/85 before:from-[#6d28d9] before:to-[#9333ea] before:opacity-0 hover:text-white hover:before:opacity-100 focus-visible:text-white focus-visible:before:opacity-100 active:text-white active:before:opacity-100`;

/** Pages a menu covers, so its trigger is highlighted while you are on one of them. */
const MENU_PATHS: Record<MenuId, string[]> = {
  fonts: FONTS_MENU.flatMap((s) => [s.href ?? "", ...s.links.map((l) => l.href)]),
  tools: Object.values(TEXT_TOOLS_MENU).flatMap((s) => s.links.map((l) => l.href)),
};

/** One row of the mega menu: two columns with a thin vertical divider between them. */
function Row({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 divide-x divide-line [&>*]:min-w-0 [&>*]:px-5 [&>*]:py-4">{children}</div>;
}
/** Thin horizontal divider between rows. */
const RowDivider = () => <hr className="mx-5 border-line" />;

/** Desktop navigation (xl and up): Home, the Fonts and Text Tools mega menus, then plain links. */
export default function DesktopNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState<MenuId | null>(null);
  const rootRef = useRef<HTMLElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const baseId = useId();
  const close = useCallback(() => setOpen(null), []);
  const btnId = (id: MenuId) => `${baseId}-${id}-btn`;
  const panelId = (id: MenuId) => `${baseId}-${id}`;

  // Close on route change, outside click and Escape.
  useEffect(() => close(), [pathname, close]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) close();
    };
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        const trigger = document.getElementById(btnId(open));
        close();
        trigger?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
    // btnId only depends on baseId, which never changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, close]);
  useEffect(() => () => void (hoverTimer.current && clearTimeout(hoverTimer.current)), []);

  // Hover opening for mouse users. The close delay lets the cursor cross the gap into the panel.
  const canHover = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hoverOpen = (id: MenuId) => {
    if (!canHover()) return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpen(id), open ? 0 : 100);
  };
  const hoverClose = () => {
    if (!canHover()) return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpen(null), 250);
  };

  // Arrow Down on a trigger opens its menu and moves focus to the first link.
  const onTriggerKey = (id: MenuId) => (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    setOpen(id);
    requestAnimationFrame(() => document.getElementById(panelId(id))?.querySelector<HTMLElement>("a")?.focus());
  };

  const item = (id: MenuId, label: string, content: ReactNode, width: string) => {
    const isOpen = open === id;
    // The home page belongs to Home, so it never lights up a menu trigger.
    const active = MENU_PATHS[id].some((h) => h && h !== "/" && isCurrent(pathname, h));
    return (
      <li className="relative" onMouseEnter={() => hoverOpen(id)} onMouseLeave={hoverClose}>
        <button
          type="button"
          id={btnId(id)}
          aria-expanded={isOpen}
          aria-controls={panelId(id)}
          aria-haspopup="true"
          onClick={() => setOpen(isOpen ? null : id)}
          onKeyDown={onTriggerKey(id)}
          className={`${topLink} ${isOpen || active ? pillOn : pillOff}`}
        >
          {label}
          <ChevronDown className={`size-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
        {isOpen && (
          <div
            id={panelId(id)}
            role="region"
            aria-labelledby={btnId(id)}
            // The invisible ::before strip bridges the gap under the trigger so hover is not lost.
            className={`fc-menu-panel absolute left-0 top-[calc(100%+0.75rem)] z-50 ${width} max-w-[calc(100vw-2rem)] before:absolute before:inset-x-0 before:-top-3 before:h-3 before:content-['']`}
          >
            {/* Small notch pointing up at the open menu button. */}
            <span aria-hidden="true" className="absolute -top-[7px] left-10 size-4 rotate-45 rounded-tl-[3px] border-l border-t border-line bg-surface" />
            <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-[1.75rem] border border-line bg-surface py-3 shadow-[0_30px_70px_-24px_rgb(109_40_217/0.5),0_12px_28px_-16px_rgb(124_58_237/0.3)] [scrollbar-width:thin]">
              {content}
            </div>
          </div>
        )}
      </li>
    );
  };

  const t = TEXT_TOOLS_MENU;
  const id = (menu: MenuId) => `${baseId}-${menu}`;
  const fonts = (
    <div>
      <Row>
        <MegaSection section={FONTS_MENU[0]} onNavigate={close} idPrefix={id("fonts")} />
        <MegaSection section={FONTS_MENU[1]} onNavigate={close} idPrefix={id("fonts")} />
      </Row>
      <RowDivider />
      <Row>
        <MegaSection section={FONTS_MENU[2]} onNavigate={close} idPrefix={id("fonts")} />
        <MegaSection section={FONTS_MENU[3]} onNavigate={close} idPrefix={id("fonts")} />
      </Row>
    </div>
  );
  const tools = (
    <div>
      <Row>
        <MegaSection section={t.generators} onNavigate={close} idPrefix={id("tools")} />
        <MegaSection section={t.utilities} onNavigate={close} idPrefix={id("tools")} />
      </Row>
      <RowDivider />
      {/* Formatting sits under the generators, as in the reference; the right side stays open. */}
      <div className="grid grid-cols-2 [&>*]:min-w-0 [&>*]:px-5 [&>*]:py-4">
        <MegaSection section={t.formatting} onNavigate={close} idPrefix={id("tools")} />
      </div>
    </div>
  );

  return (
    <nav aria-label="Main" ref={rootRef} className="hidden xl:block">
      <ul className="flex items-center gap-0.5">
        <li>
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`${topLink} gap-1.5 ${pathname === "/" ? homeOn : homeOff}`}
          >
            <House className="size-[1.1rem]" aria-hidden="true" />
            Home
          </Link>
        </li>
        {item("fonts", "Fonts", fonts, "w-[46rem]")}
        {item("tools", "Text Tools", tools, "w-[44rem]")}
        {HEADER_LINKS.map((l) => {
          const current = isCurrent(pathname, l.href);
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={current ? "page" : undefined}
                className={`${topLink} ${current ? pillOn : pillOff}`}
              >
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
