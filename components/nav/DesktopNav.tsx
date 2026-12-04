"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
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

/** Pages a menu covers, so its trigger is highlighted while you are on one of them. */
const MENU_PATHS: Record<MenuId, string[]> = {
  fonts: FONTS_MENU.flatMap((s) => [s.href ?? "", ...s.links.map((l) => l.href)]),
  tools: Object.values(TEXT_TOOLS_MENU).flatMap((s) => s.links.map((l) => l.href)),
};

/** A cell in the mega menu grid; dividers come from the borders passed in. */
function Cell({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`min-w-0 p-4 ${className}`}>{children}</div>;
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
            <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-[1.5rem] border border-line bg-surface p-2 shadow-[0_28px_60px_-22px_rgb(109_40_217/0.45),0_10px_24px_-14px_rgb(124_58_237/0.25)] [scrollbar-width:thin]">
              {content}
            </div>
          </div>
        )}
      </li>
    );
  };

  const t = TEXT_TOOLS_MENU;
  const fonts = (
    <div className="grid grid-cols-2">
      {FONTS_MENU.map((s, i) => (
        <Cell key={s.id} className={`${i % 2 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line" : ""}`}>
          <MegaSection section={s} onNavigate={close} idPrefix={`${baseId}-fonts`} />
        </Cell>
      ))}
    </div>
  );
  const tools = (
    <div>
      <div className="grid grid-cols-2">
        <Cell>
          <MegaSection section={t.generators} onNavigate={close} idPrefix={`${baseId}-tools`} />
        </Cell>
        <Cell className="border-l border-line">
          <MegaSection section={t.utilities} onNavigate={close} idPrefix={`${baseId}-tools`} />
        </Cell>
      </div>
      <Cell className="border-t border-line">
        <MegaSection section={t.formatting} onNavigate={close} columns={3} idPrefix={`${baseId}-tools`} />
      </Cell>
    </div>
  );

  return (
    <nav aria-label="Main" ref={rootRef} className="hidden xl:block">
      <ul className="flex items-center gap-0.5">
        <li>
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`${topLink} ${pathname === "/" ? pillOn : pillOff}`}
          >
            Home
          </Link>
        </li>
        {item("fonts", "Fonts", fonts, "w-[42rem]")}
        {item("tools", "Text Tools", tools, "w-[40rem]")}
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
