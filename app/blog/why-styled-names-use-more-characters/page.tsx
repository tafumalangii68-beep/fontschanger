import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Calculator, Clock, Lightbulb, UserRound } from "lucide-react";
import Container from "@/components/Container";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { formatPostDate, getPost } from "@/data/blog";
import { FONT_STYLES, bold, boldScript, bubbles, doubleStruck, smallCaps, vaporwave } from "@/lib/fonts";
import { blogPostingJsonLd, buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import emojiArt from "@/public/images/blog/characters-emoji.webp";
import stylesArt from "@/public/images/blog/characters-styles.webp";
import tipsArt from "@/public/images/blog/characters-tips.webp";

const SLUG = "why-styled-names-use-more-characters";
const post = getPost(SLUG);
const path = `/blog/${SLUG}`;

export const metadata = post
  ? buildMetadata({
      title: post.title,
      description: post.description,
      path,
      absoluteTitle: true,
      image: post.shareImage ? { url: post.shareImage, width: 1200, height: 630, alt: post.coverAlt ?? post.title } : undefined,
    })
  : {};

/** The three ways to count text. All numbers on this page are computed, never typed in by hand. */
const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
const visible = (s: string) => Array.from(segmenter.segment(s)).length;
const codePoints = (s: string) => Array.from(s).length;
const utf16 = (s: string) => s.length;

const style = (id: string) => FONT_STYLES.find((s) => s.id === id)!.transform;

const NAME = "Sara";
const STYLE_ROWS: { label: string; text: string; href?: string }[] = [
  { label: "Plain text", text: NAME },
  { label: "Small caps", text: smallCaps(NAME), href: "/fonts/small-text" },
  { label: "Bubble letters", text: bubbles(NAME), href: "/fonts/bubble-letters" },
  { label: "Wide (vaporwave)", text: vaporwave(NAME), href: "/fonts/aesthetic-fonts" },
  { label: "Bold serif", text: bold(NAME), href: "/fonts/bold-text" },
  { label: "Bold cursive", text: boldScript(NAME), href: "/fonts/cursive-fonts" },
  { label: "Double struck", text: doubleStruck(NAME), href: "/fonts/double-struck" },
  { label: "Strikethrough", text: style("strikethrough")(NAME), href: "/fonts/strikethrough-text" },
  { label: "Glitch", text: style("glitch")(NAME), href: "/fonts/glitch-text" },
];

const EXTRA_ROWS: { label: string; text: string }[] = [
  { label: "Text heart", text: "♡" },
  { label: "Red heart emoji", text: "❤️" },
  { label: "Sparkles emoji", text: "✨" },
  { label: "Thumbs up, skin tone", text: "👍🏽" },
  { label: "Family emoji", text: "👨‍👩‍👧" },
  { label: "Name frame", text: "꧁ ꧂" },
];

/** An illustration inside the article, full width of the text column. */
function Figure({
  src,
  alt,
  priority,
  caption,
}: {
  src: StaticImageData;
  alt: string;
  priority?: boolean;
  caption?: React.ReactNode;
}) {
  return (
    <figure className="not-prose my-7">
      <Image
        src={src}
        alt={alt}
        placeholder="blur"
        priority={priority}
        sizes="(min-width: 800px) 768px, 100vw"
        // Never stretch a small image past its real size; it would look blurry.
        style={{ maxWidth: src.width }}
        className="mx-auto h-auto w-full rounded-[1.25rem] border border-line shadow-[var(--shadow-card)]"
      />
      {caption && (
        <figcaption className="mt-2.5 text-center text-sm text-muted [&_a]:font-semibold [&_a]:text-accent-strong [&_a]:underline [&_a]:underline-offset-2">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function Callout({ icon: Icon, title, children }: { icon: typeof Lightbulb; title: string; children: React.ReactNode }) {
  return (
    <aside className="not-prose my-8 rounded-[var(--radius-card)] border border-accent/30 bg-accent-soft/60 p-5">
      <p className="flex items-center gap-2 font-bold text-ink">
        <Icon className="size-5 text-accent dark:text-accent-strong" aria-hidden="true" />
        {title}
      </p>
      <div className="mt-2 leading-relaxed text-body">{children}</div>
    </aside>
  );
}

const table = "not-prose my-6 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-surface";
const th = "px-3 py-2.5 sm:px-4 text-left text-xs font-bold uppercase tracking-wider text-muted";
const td = "px-3 py-3 sm:px-4 text-left align-top";

function CountTable({ rows, firstHeading }: { rows: { label: string; text: string; href?: string }[]; firstHeading: string }) {
  return (
    <div className={table}>
      <table className="w-full text-[0.9rem] sm:text-[0.95rem]">
        <thead className="border-b border-line bg-paper">
          <tr>
            <th className={th}>{firstHeading}</th>
            <th className={th}>Looks like</th>
            <th className={th}>You see</th>
            <th className={th}>Code points</th>
            <th className={th}>UTF-16 units</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r) => (
            <tr key={r.label}>
              <td className={`${td} font-semibold text-ink`}>
                {r.href ? <Link href={r.href} className="underline decoration-line underline-offset-2 hover:text-accent">{r.label}</Link> : r.label}
              </td>
              <td className={`${td} text-ink`}>
                <span className="glyph text-lg">{r.text}</span>
              </td>
              <td className={`${td} text-body`}>{visible(r.text)}</td>
              <td className={`${td} text-body`}>{codePoints(r.text)}</td>
              <td className={`${td} font-semibold text-ink`}>{utf16(r.text)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function StyledCharactersPost() {
  if (!post) notFound();
  const boldName = bold(NAME);

  return (
    <>
      <JsonLd
        data={blogPostingJsonLd({
          title: post.title,
          description: post.description,
          path,
          published: post.published,
          updated: post.updated,
          author: siteConfig.author,
          image: post.shareImage,
        })}
      />
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Why styled names use more characters", path },
        ]}
        title={post.title}
        intro="You type a four-letter name in a fancy font, paste it into your bio, and the app says you used eight characters. Here is why that happens, which styles cost the most, and how to fit more into tight limits."
      >
        <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <UserRound className="size-4" aria-hidden="true" />
            By <span className="font-semibold text-ink">{siteConfig.author}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4" aria-hidden="true" />
            <time dateTime={post.published}>{formatPostDate(post.published)}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4" aria-hidden="true" />
            {post.readingMinutes} min read
          </span>
        </p>
      </PageHero>

      <Container className="pt-6">
        <article className="prose-fc max-w-3xl">
          {post.cover && <Figure src={post.cover} alt={post.coverAlt ?? ""} priority />}
          <p>
            Bios and names have strict limits: 150 characters for an Instagram bio, 80 for a TikTok bio, 32 for a Discord
            display name, and even fewer in many games. Plain text fits exactly as you expect. Styled text often does not.
            The name <span className="glyph">{boldName}</span> looks like four letters, yet many apps count it as{" "}
            {utf16(boldName)}.
          </p>

          <Callout icon={Lightbulb} title="The short answer">
            Fancy fonts are made from special Unicode characters. Many of them, along with most emoji, are stored as two
            &ldquo;units&rdquo; inside your phone, and many apps count those units instead of the letters you see. Line
            styles and glitch text add invisible marks on top. Use styles that cost one unit per letter, style only the
            important words, and check your text in a{" "}
            <Link href="/text-tools/character-counter">character counter</Link> before you save.
          </Callout>

          <h2 id="what-you-see-vs-what-apps-count">What you see vs what apps count</h2>
          <p>
            Every character you type has a number in Unicode, called a <strong>code point</strong>. A plain &ldquo;S&rdquo;
            is U+0053. The bold &ldquo;𝐒&rdquo; is a different character, U+1D412. That is how fancy fonts work: they swap
            letters for look-alike characters. Read{" "}
            <Link href="/blog/how-fancy-font-generators-work">how fancy font generators work</Link> for the full story.
          </p>
          <p>
            The catch is how those characters are stored. Most apps and websites keep text in a format called{" "}
            <strong>UTF-16</strong>. Common characters fit in one UTF-16 unit, but characters with large numbers, like
            U+1D412, need two. When an app counts its text limit in UTF-16 units, every one of those letters costs you two.
          </p>
          <p>So there are three different ways to count the same text:</p>
          <ul>
            <li>
              <strong>You see:</strong> the letters and symbols on screen.
            </li>
            <li>
              <strong>Code points:</strong> the Unicode characters behind them, including invisible marks.
            </li>
            <li>
              <strong>UTF-16 units:</strong> how the text is stored, and what many apps count.
            </li>
          </ul>

          <h2 id="which-styles-cost-more">Which styles cost more</h2>
          <Figure
            src={stylesArt}
            alt="A golden balance scale with four plain letter blocks on the light side and four ornate bold and cursive letter blocks weighing down the other side"
            caption={
              <>
                Try one-unit styles in the <Link href="/fonts/small-text">small text generator</Link>
              </>
            }
          />
          <p>
            Here is the name &ldquo;{NAME}&rdquo; in different styles. The numbers are worked out by this page from the
            real characters, so they are exact:
          </p>
          <CountTable rows={STYLE_ROWS} firstHeading="Style" />
          <p>Three groups stand out:</p>
          <ul>
            <li>
              <strong>One unit per letter:</strong> small caps, bubble letters and wide text use characters with small
              numbers, so they cost the same as plain text.
            </li>
            <li>
              <strong>Two units per letter:</strong> bold, italic, cursive, double struck and gothic styles come from the
              &ldquo;Mathematical Alphanumeric Symbols&rdquo; block, which sits above the one-unit range.
            </li>
            <li>
              <strong>Extra marks per letter:</strong> strikethrough, underline and glitch text add combining marks after
              each letter. You see one letter, but the app stores two or more characters.
            </li>
          </ul>

          <h2 id="symbols-and-emoji">Symbols, emoji and hidden extras</h2>
          <Figure
            src={emojiArt}
            alt="A red heart emoji and a family emoji pulled apart into their separate pieces, showing one emoji can be built from several parts"
            caption={
              <>
                Cheaper text symbols: <Link href="/symbols/hearts">hearts</Link> and{" "}
                <Link href="/symbols/stars-arrows">stars</Link>
              </>
            }
          />
          <p>Decorations can cost even more than letters, because many emoji are built from several characters:</p>
          <CountTable rows={EXTRA_ROWS} firstHeading="Symbol" />
          <ul>
            <li>
              A red heart is a heart character plus an invisible &ldquo;show as emoji&rdquo; selector.
            </li>
            <li>A skin tone is a second emoji joined to the first.</li>
            <li>Family and group emoji are several people glued together with invisible joiners.</li>
            <li>Spaces count too, so the space inside a frame like ꧁ ꧂ is one more character.</li>
          </ul>
          <p>
            Plain text symbols such as ♡, ★ and ✿ usually cost just one unit, which makes them a cheaper choice than emoji
            when space is tight. Browse them on the <Link href="/symbols/hearts">heart symbols</Link> and{" "}
            <Link href="/symbols/stars-arrows">star symbols</Link> pages.
          </p>

          <h2 id="how-apps-count">How different apps count</h2>
          <p>
            Apps don&apos;t all count the same way, and they can change how they count with updates. In practice you will
            see three behaviours:
          </p>
          <ul>
            <li>
              <strong>Counting UTF-16 units:</strong> common in apps and websites, because it is how most programming
              languages measure text. Bold and cursive letters and most emoji count as two.
            </li>
            <li>
              <strong>Counting code points:</strong> each character counts once, but combining marks still count, so
              strikethrough and glitch text stay expensive.
            </li>
            <li>
              <strong>Weighted counting:</strong> X (Twitter) counts most Latin letters as one and many other characters,
              including emoji and styled math letters, as two.
            </li>
          </ul>
          <p>
            The safe rule: assume a styled letter or emoji may cost two, and a line or glitch letter may cost two or more.
          </p>

          <h2 id="check-before-you-save">How to check before you hit the limit</h2>
          <ol>
            <li>Make your styled text in the <Link href="/">font generator</Link>.</li>
            <li>
              Paste it into the <Link href="/text-tools/character-counter">character counter</Link> to see its length.
            </li>
            <li>If you are close to the app&apos;s limit, leave extra room for styled letters and emoji.</li>
            <li>Paste it into the app and read the app&apos;s own counter before you save.</li>
          </ol>

          <h2 id="tips">Tips to fit more into a bio or name</h2>
          <Figure
            src={tipsArt}
            alt="An almost full purple progress bar above scissors trimming a long ribbon of ornate letters down to a short ribbon of two plain letters"
            caption={
              <>
                Check your length with the <Link href="/text-tools/character-counter">character counter</Link>
              </>
            }
          />
          <Callout icon={Calculator} title="Save characters without losing the style">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Style one line, not the whole bio.</strong> Keep the rest plain.
              </li>
              <li>
                <strong>Pick one-unit styles</strong> such as <Link href="/fonts/small-text">small caps</Link> or{" "}
                <Link href="/fonts/bubble-letters">bubble letters</Link> when the limit is tight.
              </li>
              <li>
                <strong>Skip line and glitch styles</strong> in short fields like game names.
              </li>
              <li>
                <strong>Use text symbols instead of emoji</strong> where they look good: ♡ instead of ❤️.
              </li>
              <li>
                <strong>Avoid long emoji</strong> such as families, flags and skin tones in names.
              </li>
              <li>
                <strong>Drop the spaces</strong> inside frames if the app allows it: ꧁Sara꧂ instead of ꧁ Sara ꧂.
              </li>
            </ul>
          </Callout>
          <p>
            Making a game name? Short limits matter most there. Our guide to{" "}
            <Link href="/blog/how-to-create-unique-gamer-tags">creating unique gamer tags</Link> shows how to keep a styled
            tag short.
          </p>

          <h2 id="summary">Quick recap</h2>
          <ul>
            <li>Fancy fonts are special Unicode characters, and many are stored as two units.</li>
            <li>Many apps count those units, so bold and cursive letters can cost two each.</li>
            <li>Line and glitch styles add invisible marks, and many emoji are several characters joined together.</li>
            <li>Small caps, bubble letters, wide text and plain symbols are the cheapest styles.</li>
            <li>Check with a character counter and leave room before you hit the limit.</li>
          </ul>
        </article>

        <aside className="mt-10 max-w-3xl rounded-[1.5rem] bg-navy p-6 text-white sm:p-8">
          <p className="flex items-center gap-2 text-xl font-extrabold">
            <Calculator className="size-5 text-[#c4abff]" aria-hidden="true" />
            Count before you paste
          </p>
          <p className="mt-2 text-white/80">Check how long your styled name or bio really is.</p>
          <Link
            href="/text-tools/character-counter"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-bold text-white transition-colors hover:bg-[#7a45f0]"
          >
            Open the character counter
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </aside>

        <nav aria-labelledby="keep-reading" className="mt-10 max-w-3xl">
          <h2 id="keep-reading" className="text-lg font-bold text-ink">
            Keep exploring
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {[
              { href: "/text-tools/character-counter", label: "Character counter" },
              { href: "/blog/how-fancy-font-generators-work", label: "How fancy font generators work" },
              { href: "/fonts/small-text", label: "Small text generator" },
              { href: "/fonts/instagram-fonts", label: "Instagram fonts" },
              { href: "/blog/how-to-create-unique-gamer-tags", label: "How to create unique gamer tags" },
              { href: "/blog", label: "All blog posts" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 font-semibold text-ink shadow-sm transition-colors hover:border-accent"
                >
                  {l.label}
                  <ArrowRight className="size-4 text-muted group-hover:text-accent" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </>
  );
}
