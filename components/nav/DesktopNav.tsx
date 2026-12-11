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

/** The mega menu body: one column per section, with thin vertical dividers between them. */
function Columns({ count, children }: { count: 3 | 4; children: ReactNode }) {
  // Four columns get slightly less side padding so every heading fits on one line.
  const cols = count === 4 ? "grid-cols-4 [&>*]:px-4" : "grid-cols-3 [&>*]:px-5";
  return <div className={`grid ${cols} divide-x divide-line [&>*]:min-w-0 [&>*]:py-3`}>{children}</div>;
}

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
      // The <li> is not positioned, so the wide panel is placed against the whole nav instead.
      <li onMouseEnter={() => hoverOpen(id)} onMouseLeave={hoverClose}>
        <span className="relative inline-flex">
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
          {/* Small notch pointing up at the open menu button, drawn over the panel's top edge. */}
          {isOpen && (
            <span
              aria-hidden="true"
              className="fc-menu-panel absolute top-[calc(100%+0.75rem-7px)] left-1/2 z-[60] size-4 -translate-x-1/2 rotate-45 rounded-tl-[3px] border-t border-l border-line bg-surface"
            />
          )}
        </span>
        {isOpen && (
          <div
            id={panelId(id)}
            role="region"
            aria-labelledby={btnId(id)}
            // Centred under the nav so the wide multi-column panel stays on screen.
            // The invisible ::before strip bridges the gap under the trigger so hover is not lost.
            className={`fc-menu-panel absolute left-1/2 top-[calc(100%+0.75rem)] z-50 -translate-x-1/2 ${width} max-w-[calc(100vw-2rem)] before:absolute before:inset-x-0 before:-top-3 before:h-3 before:content-['']`}
          >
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
  // Fonts: Font Styles | Social Media Fonts | Symbols & Copy-Paste | Gaming & Names.
  const fonts = (
    <Columns count={4}>
      {FONTS_MENU.map((s) => (
        <MegaSection key={s.id} section={s} onNavigate={close} idPrefix={id("fonts")} />
      ))}
    </Columns>
  );
  // Text Tools: Text Generators | Text Utilities | Text Formatting.
  const tools = (
    <Columns count={3}>
      <MegaSection section={t.generators} onNavigate={close} idPrefix={id("tools")} />
      <MegaSection section={t.utilities} onNavigate={close} idPrefix={id("tools")} />
      <MegaSection section={t.formatting} onNavigate={close} idPrefix={id("tools")} />
    </Columns>
  );

  return (
    <nav aria-label="Main" ref={rootRef} className="relative hidden xl:block">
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
        {item("fonts", "Fonts", fonts, "w-[74rem]")}
        {item("tools", "Text Tools", tools, "w-[57rem]")}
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
