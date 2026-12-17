/**
 * Blog posts, newest first. Each post has its own page in app/blog/<slug>/page.tsx.
 */
import type { StaticImageData } from "next/image";
import aestheticCover from "@/public/images/blog/aesthetic-cover.webp";
import charactersCover from "@/public/images/blog/characters-cover.webp";
import coupleCover from "@/public/images/blog/couple-cover.webp";
import freeFireCover from "@/public/images/blog/freefire-cover.webp";
import gamerTagCover from "@/public/images/blog/gamertag-cover.webp";
import fancyFontsCover from "@/public/images/blog/fancy-fonts-cover.webp";
import gamingCover from "@/public/images/blog/gaming-cover.webp";
import guideCover from "@/public/images/blog/guide-cover.webp";
import whatsappCover from "@/public/images/blog/whatsapp-cover.webp";
import youtubeCover from "@/public/images/blog/youtube-cover.webp";

export type BlogPost = {
  slug: string;
  title: string;
  /** Used for the meta description and the card on /blog. */
  description: string;
  /** ISO date (YYYY-MM-DD). */
  published: string;
  updated?: string;
  readingMinutes: number;
  tags: string[];
  cover?: StaticImageData;
  coverAlt?: string;
  /** 1200x630 JPEG in /public used when the post is shared on social media. */
  shareImage?: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "why-styled-names-use-more-characters",
    title: "Why Your Styled Name Uses Up More Characters Than Expected",
    description:
      "Why fancy fonts, symbols and emoji eat into bio and name limits faster than plain text, which styles cost the most, and how to fit more in.",
    published: "2026-12-17",
    readingMinutes: 6,
    tags: ["Guide", "Unicode"],
    cover: charactersCover,
    coverAlt:
      "A phone showing a bio box whose character counter jumps from 138/150 in green to 152/150 in red, surrounded by styled letter blocks, some split in two",
    shareImage: "/images/blog/characters-og.jpg",
  },
  {
    slug: "how-to-create-unique-gamer-tags",
    title: "How to Create Unique Gamer Tags Using a Font Generator",
    description:
      "Make a unique gamer tag in five steps: pick a strong base name, style it with a font generator, add symbols, check each platform's rules and test it.",
    published: "2026-12-13",
    readingMinutes: 7,
    tags: ["Gaming", "How to"],
    cover: gamerTagCover,
    coverAlt:
      "A glowing purple game controller under a winged name card with a crown on top, surrounded by a skull, crossed swords, a lightning bolt and stars",
    shareImage: "/images/blog/gamertag-og.jpg",
  },
  {
    slug: "how-to-change-free-fire-name",
    title: "How to Change Your Free Fire Name (and Make It Stylish)",
    description:
      "Step-by-step guide to changing your Free Fire name with a Name Change Card or diamonds, plus stylish name ideas, symbols and fixes when a name is rejected.",
    published: "2026-12-11",
    readingMinutes: 6,
    tags: ["Free Fire", "How to"],
    cover: freeFireCover,
    coverAlt:
      "A phone showing a game profile with a glowing pencil edit icon next to an empty name bar, surrounded by a gold crown, a skull, a crossed-swords shield and blue diamonds",
    shareImage: "/images/blog/freefire-og.jpg",
  },
  {
    slug: "cute-couple-names-matching-bios-instagram",
    title: "Cute Couple Names and Matching Bios for Instagram",
    description:
      "Cute couple names and matching Instagram bios to copy: names joined with hearts, his and her bio pairs, anniversary lines and tips to keep it sweet.",
    published: "2026-12-09",
    readingMinutes: 6,
    tags: ["Instagram", "Names"],
    cover: coupleCover,
    coverAlt:
      "Two phones leaning towards each other, a purple one with a boy's profile and a pink one with a girl's profile, with a big glossy pink heart, a gold infinity sign and small hearts between them",
    shareImage: "/images/blog/couple-og.jpg",
  },
  {
    slug: "fonts-changer-guide",
    title: "Fonts Changer Guide: Make Your Text Look Different Anywhere",
    description:
      "A complete guide to Fonts Changer: change your text style, find fonts fast, save favourites, add symbols and bios, and paste styled text into any app.",
    published: "2026-12-04",
    readingMinutes: 7,
    tags: ["Guide", "How to"],
    cover: guideCover,
    coverAlt:
      "A purple phone showing the word Fonts in gold cursive, white bold, pink bubble and silver gothic letters, next to chat, camera, video, gamepad and heart icons",
    shareImage: "/images/blog/guide-og.jpg",
  },
  {
    slug: "fancy-text-for-youtube",
    title: "Fancy Text for YouTube: Channel Names, Titles and Comments",
    description:
      "Where fancy text works on YouTube: channel names, descriptions, titles and comments. Ideas to copy, built-in comment formatting and what to keep plain.",
    published: "2026-11-30",
    readingMinutes: 6,
    tags: ["YouTube", "How to"],
    cover: youtubeCover,
    coverAlt:
      "A phone on a wooden desk showing a video channel page with a sunset banner, next to a laptop playing a lake video, a golden comment bubble and a purple mug",
    shareImage: "/images/blog/youtube-og.jpg",
  },
  {
    slug: "cool-fonts-for-gaming-names",
    title: "Cool Fonts for Gaming Names: PUBG, Free Fire and Fortnite",
    description:
      "Make a stylish gaming name with cool fonts and symbols. Name ideas to copy for PUBG, BGMI, Free Fire and Fortnite, plus fixes when a name won't work.",
    published: "2026-11-27",
    readingMinutes: 6,
    tags: ["Gaming", "Names"],
    cover: gamingCover,
    coverAlt:
      "A purple phone on a stand showing a golden winged name tag with a crown, next to a purple gamepad, a golden headset, a crosshair and purple gems",
    shareImage: "/images/blog/gaming-og.jpg",
  },
  {
    slug: "aesthetic-fonts-for-names-bios-captions",
    title: "Aesthetic Fonts for Stylish Names, Bios and Captions",
    description:
      "How to use aesthetic fonts in your name, bio and captions: the best soft styles, ideas to copy, symbol tips and how to keep it readable.",
    published: "2026-11-23",
    readingMinutes: 6,
    tags: ["Aesthetic", "Instagram"],
    cover: aestheticCover,
    coverAlt:
      "A lilac phone showing a profile with a golden name bar and a crown, surrounded by pink lilies, clouds, a golden moon, a heart and sparkles",
    shareImage: "/images/blog/aesthetic-og.jpg",
  },
  {
    slug: "how-to-format-text-in-whatsapp",
    title: "How to Format Text in WhatsApp: Bold, Italic, Strikethrough",
    description:
      "Write bold, italic, strikethrough and monospace text in WhatsApp with simple symbols or the menu. Plus lists, quotes and fixes when it doesn't work.",
    published: "2026-11-20",
    readingMinutes: 5,
    tags: ["WhatsApp", "How to"],
    cover: whatsappCover,
    coverAlt:
      "A purple phone showing WhatsApp chat bubbles with bold, italic and crossed-out text, surrounded by a golden asterisk, underscore and tilde",
    shareImage: "/images/blog/whatsapp-og.jpg",
  },
  {
    slug: "how-fancy-font-generators-work",
    title: "How Fancy Font Generators Work (Unicode Explained Simply)",
    description:
      "Fancy text is not a font. Learn how generators swap letters for Unicode characters, why the style survives copy and paste, and why boxes appear.",
    published: "2026-11-15",
    readingMinutes: 7,
    tags: ["Unicode", "How it works"],
    cover: fancyFontsCover,
    coverAlt:
      "A large purple letter A on a stand, with the same letter shown in bold, cursive, Old English, double-struck and circled styles along a glowing line",
    shareImage: "/images/blog/fancy-fonts-og.jpg",
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
