import Link from "next/link";
import {
  Bold,
  Bookmark,
  Camera,
  ChevronRight,
  CircleHelp,
  Cookie,
  FileText,
  Info,
  Layers,
  type LucideIcon,
  Mail,
  Newspaper,
  RotateCcw,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Strikethrough,
  TriangleAlert,
  Type,
  Users,
  WandSparkles,
  Zap,
} from "lucide-react";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import Logo from "@/components/Logo";
import { fontPages } from "@/data/font-pages";
import { FONTS_MENU, type MegaSection, type NavLink, TEXT_TOOLS_MENU } from "@/lib/navigation";
import { legalNav, siteConfig } from "@/lib/site-config";

/** An icon is either a lucide icon or a short Unicode glyph that shows the style itself. */
type RowIcon = LucideIcon | string;
type Row = { label: string; href: string; icon?: RowIcon };
type Category = { title: string; icon: RowIcon; tone: string; rows: Row[] };

const FONT_ICONS: Record<string, RowIcon> = {
  "instagram-fonts": Camera,
  "cursive-fonts": "𝒜",
  "bold-text": Bold,
  "aesthetic-fonts": Sparkles,
  "small-text": "Aa",
  "glitch-text": Zap,
  "upside-down-text": RotateCcw,
  "strikethrough-text": Strikethrough,
  "old-english-font": "𝕭",
  "bubble-letters": "ⓑ",
  "double-struck": "𝔹",
  "gothic-fonts": "𝔊",
  "tiny-text": "ᵃ",
  "outline-fonts": "𝕆",
  "italic-text": "𝘐",
  "underline-text": "U̲",
};

const LEGAL_ICONS: Record<string, LucideIcon> = {
  "/about": Users,
  "/contact": Mail,
  "/privacy-policy": ShieldCheck,
  "/terms-and-conditions": FileText,
  "/cookie-policy": Cookie,
  "/disclaimer": TriangleAlert,
};

/** Shorter footer labels for long page names, so rows stay on one line. */
const SHORT_LABELS: Record<string, string> = {
  "/fonts/double-struck": "Double Struck",
  "/fonts/underline-text": "Underline Text",
};

const fontIcon = (href: string): RowIcon => FONT_ICONS[href.replace("/fonts/", "")] ?? Type;
const toRows = (links: NavLink[]): Row[] =>
  links.filter((l) => !l.soon).map(({ label, href }) => ({ label: SHORT_LABELS[href] ?? label, href }));
const menu = (id: string) => FONTS_MENU.find((s) => s.id === id);

function fromMenu(section: MegaSection | undefined, tone: string): Category {
  return { title: section?.label ?? "", icon: section?.icon ?? Type, tone, rows: toRows(section?.links ?? []) };
}

/**
 * Font Styles: the header's list, then every other font page that no other footer category
 * already links to. Each font page keeps a site-wide link, and none is listed twice.
 */
function fontStyles(): Category {
  const section = menu("font-styles");
  const others = [TEXT_TOOLS_MENU.generators, TEXT_TOOLS_MENU.utilities, TEXT_TOOLS_MENU.formatting, ...FONTS_MENU];
  const linkedElsewhere = new Set(
    others.filter((s) => s.id !== "font-styles").flatMap((s) => s.links.map((l) => l.href.split("#")[0])),
  );
  const listed = toRows(section?.links ?? []).map((r) => ({ ...r, icon: fontIcon(r.href) }));
  const listedHrefs = new Set(listed.map((r) => r.href));
  const extra = fontPages
    .map((p) => ({ label: SHORT_LABELS[`/fonts/${p.slug}`] ?? p.name, href: `/fonts/${p.slug}` }))
    .filter((r) => !listedHrefs.has(r.href) && !linkedElsewhere.has(r.href))
    .map((r) => ({ ...r, icon: fontIcon(r.href) }));
  return {
    title: section?.label ?? "Font Styles",
    icon: "A",
    tone: "from-[#6d28d9] to-[#a855f7]",
    rows: [...listed, ...extra],
  };
}

/** The footer's own Tools list (Blog sits under Information). */
const tools: Category = {
  title: "Tools",
  icon: WandSparkles,
  tone: "from-[#4f46e5] to-[#7c3aed]",
  rows: [
    { label: "Font Generator", href: "/", icon: Settings },
    { label: "All Font Styles", href: "/fonts", icon: Layers },
    { label: "Text Decorator", href: "/text-decorator", icon: Type },
    { label: "Bio Generator", href: "/#bio-generator", icon: "Ⓑ" },
    { label: "Symbol Generator", href: "/#text-generator", icon: Star },
    { label: "Saved Styles", href: "/#saved", icon: Bookmark },
    { label: "FAQ", href: "/faq", icon: CircleHelp },
  ],
};

const information: Category = {
  title: "Information",
  icon: Info,
  tone: "from-[#7c3aed] to-[#c026d3]",
  rows: [
    ...legalNav.map((l) => ({ label: l.label, href: l.href, icon: LEGAL_ICONS[l.href] ?? FileText })),
    { label: "Blog", href: "/blog", icon: Newspaper },
  ],
};

const FONT_STYLES_CARD = fontStyles();

/**
 * Cards grouped into the six desktop columns; short cards share a column so the footer stays low.
 * Below the xl breakpoint the groups dissolve and the cards flow as a masonry of 2–4 columns.
 */
const GROUPS: Category[][] = [
  [tools, fromMenu(TEXT_TOOLS_MENU.generators, "from-[#6d28d9] to-[#9333ea]")],
  [fromMenu(TEXT_TOOLS_MENU.utilities, "from-[#4f46e5] to-[#7c3aed]"), fromMenu(TEXT_TOOLS_MENU.formatting, "from-[#7c3aed] to-[#a855f7]")],
  [FONT_STYLES_CARD],
  [fromMenu(menu("social-fonts"), "from-[#9333ea] to-[#c026d3]")],
  [fromMenu(menu("symbols"), "from-[#7c3aed] to-[#c026d3]"), fromMenu(menu("gaming-names"), "from-[#4f46e5] to-[#9333ea]")],
  [information],
];

const rowClass =
  "group flex w-full items-center gap-1.5 py-[2px] text-left text-xs leading-[15px] text-white/75 transition-colors hover:text-white";

function RowContent({ icon: Icon, label }: { icon?: RowIcon; label: string }) {
  return (
    <>
      {Icon && (
        <span className="grid w-4 shrink-0 place-items-center text-white/80" aria-hidden="true">
          {typeof Icon === "string" ? (
            <span className="text-xs leading-none font-semibold">{Icon}</span>
          ) : (
            <Icon className="size-3.5" strokeWidth={1.75} />
          )}
        </span>
      )}
      <span className="min-w-0 flex-1">{label}</span>
      <ChevronRight
        className="size-3 shrink-0 text-[#a78bfa] opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
        aria-hidden="true"
      />
    </>
  );
}

function Card({ category, wide = false, children }: { category: Category; wide?: boolean; children?: React.ReactNode }) {
  const { title, icon: Icon, tone, rows } = category;
  return (
    <nav
      aria-label={title}
      // `wide`: on phones the card spans both masonry columns and splits its list in two.
      className={`mb-1.5 break-inside-avoid overflow-hidden rounded-2xl border border-[#8b5cf6]/40 bg-white/[0.03] shadow-[0_0_22px_-12px_rgb(139_92_246/0.7),inset_0_1px_0_rgb(255_255_255/0.06)] xl:last:mb-0 ${wide ? "[column-span:all] sm:[column-span:none]" : ""}`}
    >
      <div className={`flex items-center gap-1.5 rounded-br-[1.25rem] bg-gradient-to-r py-[2px] pr-2 pl-1.5 ${tone}`}>
        <span className="grid size-[18px] shrink-0 place-items-center rounded-md bg-white/15 text-white ring-1 ring-white/25">
          {typeof Icon === "string" ? (
            <span className="text-xs leading-none font-bold">{Icon}</span>
          ) : (
            <Icon className="size-3" aria-hidden="true" />
          )}
        </span>
        <p className="text-xs leading-tight font-bold tracking-tight text-white">{title}</p>
      </div>
      <ul className={`px-2.5 pt-0.5 pb-1 ${wide ? "columns-2 gap-x-4 sm:columns-1" : ""}`}>
        {rows.map((r) => (
          <li key={r.href} className="break-inside-avoid">
            <Link href={r.href} className={rowClass}>
              <RowContent icon={r.icon} label={r.label} />
            </Link>
          </li>
        ))}
        {children}
      </ul>
    </nav>
  );
}

/** "Your text stays on your device." pill; shown at the top on wider screens and in the bottom bar on phones. */
function PrivacyBadge({ className }: { className: string }) {
  return (
    <p
      className={`shrink-0 items-center gap-2 rounded-full border border-[#8b5cf6]/60 bg-[#7c3aed]/15 px-3 py-0.5 text-xs text-white/90 md:py-1 shadow-[0_0_16px_-8px_rgb(139_92_246/0.9)] ${className}`}
    >
      <ShieldCheck className="size-3.5 shrink-0 text-[#c4abff]" aria-hidden="true" />
      Your text stays on your device.
    </p>
  );
}

export default function SiteFooter() {
  return (
    <footer className="relative mt-10 overflow-hidden bg-[#110d2b] text-white dark:bg-[#0a0819]">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_70%_0%,rgb(124_58_237/0.18),transparent_70%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-4 pt-3.5 pb-1.5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 border-b border-white/10 pb-2 md:pb-2.5 md:flex-nowrap">
          <Link href="/" className="inline-block shrink-0 rounded-xl" aria-label="Fonts Changer home">
            <Logo inverted />
          </Link>
          <p className="order-last basis-full text-xs leading-snug text-white/70 md:order-none md:basis-auto md:flex-1">
            A free, browser-based font generator that turns plain text into fancy Unicode styles you can copy and paste.
          </p>
          <PrivacyBadge className="hidden md:inline-flex" />
        </div>

        <div className="columns-2 gap-2 pt-2 sm:columns-3 md:pt-2.5 md:columns-4 xl:grid xl:grid-cols-6 xl:items-start xl:gap-2.5">
          {GROUPS.map((group) => (
            <div key={group[0].title} className="contents xl:block">
              {group.map((c) =>
                c === information ? (
                  <Card key={c.title} category={c}>
                    <li>
                      <CookieSettingsButton className={`${rowClass} cursor-pointer`}>
                        <RowContent icon={Settings} label="Cookie Settings" />
                      </CookieSettingsButton>
                    </li>
                  </Card>
                ) : (
                  <Card key={c.title} category={c} wide={c === FONT_STYLES_CARD} />
                ),
              )}
            </div>
          ))}
        </div>
      </div>

      <svg className="relative block h-3 w-full" viewBox="0 0 1440 16" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="footer-wave" x1="0" x2="1">
            <stop offset="0" stopColor="#a855f7" />
            <stop offset="0.5" stopColor="#6d28d9" stopOpacity="0.5" />
            <stop offset="1" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        <path d="M0 3 C 240 15, 480 15, 720 9 S 1200 1, 1440 7" fill="none" stroke="url(#footer-wave)" strokeWidth="2" />
      </svg>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-0.5 px-4 py-1.5 text-xs leading-relaxed text-white/55 sm:px-6 sm:py-2">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Not affiliated with Instagram, TikTok, Meta, Discord or any other
            platform named on this site.
          </p>
          <PrivacyBadge className="inline-flex md:hidden" />
        </div>
      </div>
    </footer>
  );
}
