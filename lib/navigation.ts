/**
 * Header navigation: the Fonts and Text Tools mega menus and the plain header links.
 * EXPLORE_GROUPS, FONT_LINKS and TEXT_TOOL_LINKS are no longer menus; site search still uses them.
 * Every link already has its final URL. Items marked `soon` are pages that are not
 * written yet: menus show them with a "Soon" label and do not link them, so nobody
 * lands on a 404. When a page goes live, delete its `soon: true`.
 */
import {
  BookOpen,
  Boxes,
  CaseSensitive,
  Gamepad2,
  Heart,
  type LucideIcon,
  Palette,
  Smartphone,
  Star,
  Type,
  UserRound,
  UsersRound,
  Wrench,
} from "lucide-react";

export type NavLink = { label: string; href: string; soon?: boolean; description?: string };
export type NavGroup = {
  id: string;
  label: string;
  icon: LucideIcon;
  /** Hub page for the whole group, when there is one. */
  href?: string;
  hubSoon?: boolean;
  description: string;
  links: NavLink[];
};

export const FONT_LINKS: NavLink[] = [
  { label: "Cursive Fonts", href: "/fonts/cursive-fonts" },
  { label: "Bold Text", href: "/fonts/bold-text" },
  { label: "Aesthetic Fonts", href: "/fonts/aesthetic-fonts" },
  { label: "Small Text", href: "/fonts/small-text" },
  { label: "Glitch Text", href: "/fonts/glitch-text" },
  { label: "Upside Down Text", href: "/fonts/upside-down-text" },
  { label: "Instagram Fonts", href: "/fonts/instagram-fonts" },
  { label: "All Font Styles", href: "/fonts" },
];

export const TEXT_TOOL_LINKS: NavLink[] = [
  { label: "Font Generator", href: "/", description: "Type once, see every style" },
  { label: "Text Decorator", href: "/text-decorator", description: "Frames, wings and symbols" },
  { label: "Bio Generator", href: "/#bio-generator", description: "Ready-made styled bios" },
  { label: "Symbol Text Generator", href: "/#text-generator", description: "Mix styles with symbols" },
  { label: "Saved Styles", href: "/#saved", description: "Styles you hearted" },
];

export const GAMING: NavGroup = {
  id: "gaming",
  label: "Gaming Names",
  icon: Gamepad2,
  href: "/gaming-names",
  description: "Stylish names and symbols for games",
  links: [
    { label: "Free Fire Stylish Name", href: "/gaming-names/free-fire" },
    { label: "PUBG / BGMI Names", href: "/gaming-names/pubg-bgmi" },
    { label: "Roblox Stylish Names", href: "/gaming-names/roblox" },
    { label: "Fortnite Usernames", href: "/gaming-names/fortnite" },
    { label: "Minecraft Name Generator", href: "/gaming-names/minecraft" },
    { label: "COD & Valorant Names", href: "/gaming-names/cod-valorant" },
  ],
};

export const SOCIAL: NavGroup = {
  id: "social",
  label: "Social Media Fonts",
  icon: Smartphone,
  href: "/social-media",
  description: "Fonts for every app you post on",
  links: [
    { label: "WhatsApp Fonts", href: "/social-media/whatsapp" },
    { label: "Facebook Fonts & Bio", href: "/social-media/facebook" },
    { label: "YouTube Channel Fonts", href: "/social-media/youtube" },
    { label: "Twitter (X) Fonts", href: "/social-media/twitter-x" },
    { label: "Snapchat & Telegram Fonts", href: "/social-media/snapchat-telegram" },
    { label: "LinkedIn Bold & Italic Text", href: "/social-media/linkedin" },
    { label: "TikTok Fonts", href: "/social-media/tiktok" },
    { label: "Discord Fonts", href: "/social-media/discord" },
  ],
};

export const EXPLORE_GROUPS: NavGroup[] = [
  GAMING,
  SOCIAL,
  {
    id: "styles",
    label: "Text Styles & Generators",
    icon: Type,
    href: "/fonts",
    description: "Special letter styles to copy",
    links: [
      { label: "Strikethrough Text Generator", href: "/fonts/strikethrough-text" },
      { label: "Old English (Gothic) Font", href: "/fonts/old-english-font" },
      { label: "Bubble Letters Generator", href: "/fonts/bubble-letters" },
      { label: "Double Struck Letters", href: "/fonts/double-struck" },
      { label: "Small Caps Generator", href: "/fonts/small-text" },
      { label: "Zalgo & Glitch Text", href: "/fonts/glitch-text" },
      { label: "Italic Text Generator", href: "/fonts/italic-text" },
      { label: "Underline Text Generator", href: "/fonts/underline-text" },
    ],
  },
  {
    id: "names",
    label: "Stylish Name Ideas",
    icon: UserRound,
    href: "/names",
    description: "Ready names you can copy",
    links: [
      { label: "Stylish Names for Boys", href: "/names/boys" },
      { label: "Stylish Names for Girls", href: "/names/girls" },
      { label: "Attitude Name Generator", href: "/names/attitude" },
      { label: "Aesthetic Username Generator", href: "/names/aesthetic-usernames" },
      { label: "Royal & Unique Names", href: "/names/royal" },
      { label: "Couple Name Generator", href: "/names/couple" },
    ],
  },
  {
    id: "symbols",
    label: "Symbols & Characters",
    icon: Heart,
    href: "/symbols",
    description: "Symbols for names, bios and chats",
    links: [
      { label: "Heart Symbols", href: "/symbols/hearts" },
      { label: "Crown Symbols", href: "/symbols/crowns" },
      { label: "Star & Arrow Symbols", href: "/symbols/stars-arrows" },
      { label: "Butterfly & Flower Symbols", href: "/symbols/butterflies-flowers" },
      { label: "Kaomoji (Text Faces)", href: "/symbols/kaomoji" },
      { label: "Invisible Character (Blank Name)", href: "/symbols/invisible-character" },
      { label: "Name Symbols ꧁꧂", href: "/symbols/name-symbols" },
      { label: "Music Symbols ♫", href: "/symbols/music-symbols" },
    ],
  },
  {
    id: "guides",
    label: "Learn & Guides",
    icon: BookOpen,
    href: "/blog",
    description: "How fancy text and Unicode work",
    links: [
      { label: "Fonts Changer Guide", href: "/blog/fonts-changer-guide" },
      { label: "How Fancy Font Generators Work", href: "/blog/how-fancy-font-generators-work" },
      { label: "What Is Unicode?", href: "/blog/how-fancy-font-generators-work#what-is-unicode" },
      { label: "Look-alike Alphabets", href: "/blog/how-fancy-font-generators-work#lookalike-alphabets" },
      { label: "Why Fancy Text Shows Boxes", href: "/blog/how-fancy-font-generators-work#boxes" },
      { label: "Why Copy and Paste Works", href: "/blog/how-fancy-font-generators-work#why-copy-paste-works" },
      { label: "WhatsApp Bold, Italic & Strikethrough", href: "/blog/how-to-format-text-in-whatsapp" },
      { label: "Aesthetic Fonts for Names & Bios", href: "/blog/aesthetic-fonts-for-names-bios-captions" },
      { label: "Cool Fonts for Gaming Names", href: "/blog/cool-fonts-for-gaming-names" },
      { label: "How to Change Your Free Fire Name", href: "/blog/how-to-change-free-fire-name" },
      { label: "How to Create Unique Gamer Tags", href: "/blog/how-to-create-unique-gamer-tags" },
      { label: "Why Styled Names Use More Characters", href: "/blog/why-styled-names-use-more-characters" },
      { label: "Fancy Text for YouTube", href: "/blog/fancy-text-for-youtube" },
    ],
  },
];

/** A titled block of links inside a mega menu. `href` is the optional "View all" hub page. */
export type MegaSection = { id: string; label: string; icon: LucideIcon; href?: string; links: NavLink[] };

/** Fonts mega menu: four sections in a two-by-two grid, matching the design reference. */
export const FONTS_MENU: MegaSection[] = [
  {
    id: "font-styles",
    label: "Font Styles",
    icon: CaseSensitive,
    links: [
      { label: "Bold Text", href: "/fonts/bold-text" },
      { label: "Italic Text", href: "/fonts/italic-text" },
      { label: "Cursive Fonts", href: "/fonts/cursive-fonts" },
      { label: "Old English Font", href: "/fonts/old-english-font" },
      { label: "Gothic Fonts", href: "/fonts/gothic-fonts" },
      { label: "Small Fonts", href: "/fonts/small-text" },
      { label: "Tiny Text", href: "/fonts/tiny-text" },
      { label: "Outline Fonts", href: "/fonts/outline-fonts" },
    ],
  },
  {
    id: "social-fonts",
    label: "Social Media Fonts",
    icon: UsersRound,
    links: [
      { label: "Instagram Fonts", href: "/fonts/instagram-fonts" },
      { label: "Facebook Fonts", href: "/social-media/facebook" },
      { label: "WhatsApp Fonts", href: "/social-media/whatsapp" },
      { label: "TikTok Fonts", href: "/social-media/tiktok" },
      { label: "Discord Fonts", href: "/social-media/discord" },
      { label: "Snapchat Fonts", href: "/social-media/snapchat-telegram" },
      { label: "Bio Fonts", href: "/#bio-generator" },
    ],
  },
  {
    id: "symbols",
    label: "Symbols & Copy-Paste",
    icon: Star,
    links: [
      { label: "Heart Symbols", href: "/symbols/hearts" },
      { label: "Crown Symbols", href: "/symbols/crowns" },
      { label: "Name Symbols ꧁꧂", href: "/symbols/name-symbols" },
      { label: "Music Symbols ♫", href: "/symbols/music-symbols" },
      { label: "Emoji Symbols", href: "/symbols/emoji-symbols" },
      { label: "Invisible Characters", href: "/symbols/invisible-character" },
      { label: "Blank Names", href: "/symbols/invisible-character#blank-names" },
    ],
  },
  {
    id: "gaming-names",
    label: "Gaming & Names",
    icon: Gamepad2,
    links: [
      { label: "Stylish Names for Boys", href: "/names/boys" },
      { label: "Royal Name Style", href: "/names/royal" },
      { label: "PUBG Name Editor", href: "/gaming-names/pubg-bgmi" },
      { label: "Gaming Fonts", href: "/gaming-names" },
    ],
  },
];

/** Text Tools mega menu: generators and utilities side by side, formatting below. */
export const TEXT_TOOLS_MENU: { generators: MegaSection; utilities: MegaSection; formatting: MegaSection } = {
  generators: {
    id: "text-generators",
    label: "Text Generators",
    icon: Wrench,
    links: [
      { label: "Bold Text Generator", href: "/fonts/bold-text" },
      { label: "Cursive Font Generator", href: "/fonts/cursive-fonts" },
      { label: "Small Text Converter", href: "/fonts/small-text" },
      { label: "Glitch Text Generator", href: "/fonts/glitch-text" },
      { label: "Fancy Text Generator", href: "/" },
      { label: "Random Text Generator", href: "/text-tools/random-text-generator" },
    ],
  },
  utilities: {
    id: "text-utilities",
    label: "Text Utilities",
    icon: Boxes,
    links: [
      { label: "Case Converter", href: "/text-tools/case-converter" },
      { label: "Text Repeater", href: "/text-tools/text-repeater" },
      { label: "Text Reverser", href: "/text-tools/text-reverser" },
      { label: "Space Remover", href: "/text-tools/space-remover" },
      { label: "Character Counter", href: "/text-tools/character-counter" },
      { label: "Word Counter", href: "/text-tools/word-counter" },
    ],
  },
  formatting: {
    id: "text-formatting",
    label: "Text Formatting",
    icon: Palette,
    links: [
      { label: "WhatsApp Bold Text", href: "/blog/how-to-format-text-in-whatsapp#bold" },
      { label: "WhatsApp Italic Text", href: "/blog/how-to-format-text-in-whatsapp#italic" },
      { label: "Italic Text Generator", href: "/fonts/italic-text" },
      { label: "Underline Text Generator", href: "/fonts/underline-text" },
      { label: "Superscript Text", href: "/fonts/tiny-text#superscript" },
      { label: "Small Caps Generator", href: "/fonts/small-text#small-caps" },
      { label: "Text Decorator", href: "/text-decorator" },
    ],
  },
};

/** Plain links in the header bar, after the Text Tools menu. */
export const HEADER_LINKS: NavLink[] = [
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

/** True when a nav link points at the current page (ignores #hash links to the homepage). */
export function isCurrent(pathname: string, href: string): boolean {
  const path = href.split("#")[0] || "/";
  if (href.includes("#")) return false;
  return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(path + "/");
}
