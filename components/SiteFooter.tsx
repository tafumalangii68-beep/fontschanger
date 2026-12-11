import Link from "next/link";
import {
  ChevronRight,
  Cookie,
  FileText,
  Gamepad2,
  Info,
  LayoutGrid,
  LockKeyhole,
  type LucideIcon,
  Mail,
  PenLine,
  Settings,
  Shapes,
  TriangleAlert,
  Type,
  UserRound,
  UsersRound,
  Wrench,
} from "lucide-react";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import Logo from "@/components/Logo";
import SocialLinks from "@/components/SocialLinks";
import { legalNav, siteConfig } from "@/lib/site-config";

/** An icon is either a lucide icon or a short text glyph. */
type TileIcon = LucideIcon | string;

/** The seven categories, each linking to its hub page. Listed column by column (4 left, 3 right). */
const TOOLS: { label: string; href: string; icon: TileIcon }[] = [
  { label: "Text Generators", href: "/", icon: PenLine },
  { label: "Font Styles", href: "/fonts", icon: "Aa" },
  { label: "Symbols & Copy-Paste", href: "/symbols", icon: Shapes },
  { label: "Gaming & Names", href: "/gaming-names", icon: Gamepad2 },
  { label: "Text Utilities", href: "/text-tools", icon: LayoutGrid },
  { label: "Text Formatting", href: "/text-decorator", icon: Type },
  { label: "Social Media Fonts", href: "/social-media", icon: UsersRound },
];

const LEGAL_ICONS: Record<string, LucideIcon> = {
  "/about": UserRound,
  "/contact": Mail,
  "/privacy-policy": LockKeyhole,
  "/terms-and-conditions": FileText,
  "/cookie-policy": Cookie,
  "/disclaimer": TriangleAlert,
};

/** Gradient pill used for the "Tools" and "Information" headings. */
function Pill({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] px-4 py-1.5 text-base font-bold text-white shadow-[0_0_24px_-6px_rgb(168_85_247/0.8)]">
      <Icon className="size-[1.1rem]" aria-hidden="true" />
      {children}
    </p>
  );
}

const infoRow = "group/row flex w-full items-center gap-3 text-left text-sm text-white/85 transition-colors hover:text-white";

function InfoRowContent({ icon: Icon, label, last = false }: { icon: LucideIcon; label: string; last?: boolean }) {
  return (
    <>
      <Icon className="size-[1.1rem] shrink-0 text-white/85" strokeWidth={1.75} aria-hidden="true" />
      <span className={`flex flex-1 items-center justify-between gap-2 py-1.5 ${last ? "" : "border-b border-white/10"}`}>
        {label}
        <ChevronRight
          className="size-4 shrink-0 text-white/80 transition-transform group-hover/row:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </>
  );
}

export default function SiteFooter() {
  return (
    // Same colours as the header (components/SiteHeader.tsx), light and dark. 90deg instead of the
    // header's 100deg keeps the colours level across this much taller box, so both look the same.
    <footer className="relative mt-10 overflow-hidden bg-[linear-gradient(90deg,#1c0a4a_0%,#2b0f6b_45%,#3a1590_100%)] text-white dark:bg-[linear-gradient(90deg,#0f0726_0%,#1a0b45_50%,#26106a_100%)]">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-0 lg:py-9">
          {/* Brand */}
          <div className="lg:pr-6 xl:pr-8">
            <Link href="/" className="inline-block rounded-xl" aria-label="Fonts Changer home">
              <Logo inverted />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/80">
              A free, browser-based font generator that turns plain text into fancy Unicode styles you can copy and paste.
            </p>
            <SocialLinks />
          </div>

          {/* Tools: the seven categories */}
          <nav
            aria-label="Tools"
            className="lg:border-x lg:border-white/10 lg:px-6 xl:px-8"
          >
            <Pill icon={Wrench}>Tools</Pill>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-flow-col sm:grid-cols-[max-content_max-content] sm:grid-rows-4 sm:gap-x-12 lg:gap-x-6 xl:gap-x-10">
              {TOOLS.map(({ label, href, icon: Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex items-center gap-3 text-sm font-medium whitespace-nowrap text-white/90 transition-colors hover:text-white"
                  >
                    <span
                      className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-white ring-1 ring-[#8b5cf6]/30 transition-colors group-hover:bg-[#7c3aed]/30"
                      aria-hidden="true"
                    >
                      {typeof Icon === "string" ? (
                        <span className="text-base leading-none font-semibold italic">{Icon}</span>
                      ) : (
                        <Icon className="size-[1.15rem]" strokeWidth={1.75} />
                      )}
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Information */}
          <nav aria-label="Information" className="max-w-md lg:max-w-none lg:pl-6 xl:pl-8">
            <Pill icon={Info}>Information</Pill>
            <ul className="mt-3">
              {legalNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={infoRow}>
                    <InfoRowContent icon={LEGAL_ICONS[l.href] ?? FileText} label={l.label} />
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsButton className={`${infoRow} cursor-pointer`}>
                  <InfoRowContent icon={Settings} label="Cookie Settings" last />
                </CookieSettingsButton>
              </li>
            </ul>
          </nav>
        </div>

        <div className="h-[2px] rounded-full bg-gradient-to-r from-[#6d28d9] via-[#c084fc] to-[#6d28d9]" aria-hidden="true" />
        <p className="py-4 text-center text-xs leading-relaxed text-white/75 sm:text-sm">
          © {new Date().getFullYear()} {siteConfig.name}. Not affiliated with Instagram, TikTok, Meta, Discord or any other
          platform named on this site.
        </p>
      </div>
    </footer>
  );
}
