import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, CalendarDays, Clock, Gamepad2, Lightbulb, UserRound } from "lucide-react";
import Container from "@/components/Container";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { formatPostDate, getPost } from "@/data/blog";
import { boldFraktur, boldScript, doubleStruck, monospace, sansBold, smallCaps, superscript } from "@/lib/fonts";
import { blogPostingJsonLd, buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import examplesArt from "@/public/images/blog/gamertag-examples.webp";
import ideasArt from "@/public/images/blog/gamertag-ideas.webp";
import platformsArt from "@/public/images/blog/gamertag-platforms.webp";
import stylesArt from "@/public/images/blog/gamertag-styles.webp";

const SLUG = "how-to-create-unique-gamer-tags";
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

/** A ready-made tag people can copy, shown as a small card. */
function Example({ children }: { children: React.ReactNode }) {
  return (
    <p className="not-prose my-2 rounded-xl border border-line bg-surface px-4 py-3 text-ink">
      <span className="glyph">{children}</span>
    </p>
  );
}

const table = "not-prose my-6 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-surface";
const th = "px-3 py-2.5 sm:px-4 text-left text-xs font-bold uppercase tracking-wider text-muted";
const td = "px-3 py-3 sm:px-4 text-left align-top";

const FORMULAS: { formula: string; examples: string }[] = [
  { formula: "Adjective + noun", examples: "SilentWolf, FrozenBlade, LuckyRaven" },
  { formula: "Your name + a twist", examples: "AliOnFire, NoorNova, ZainZero" },
  { formula: "Role or playstyle", examples: "SniperSoul, MedicMia, RushKing" },
  { formula: "Two short words joined", examples: "NightByte, StormFox, PixelHex" },
  { formula: "Sound or rhythm", examples: "ZigZag, KaBoom, VexVex" },
];

const STYLES: { style: string; sample: string; vibe: string }[] = [
  { style: "Gothic bold", sample: boldFraktur("Shadow"), vibe: "Dark, dangerous, clan leader" },
  { style: "Double struck", sample: doubleStruck("VIPER"), vibe: "Sharp and techy" },
  { style: "Bold cursive", sample: boldScript("Luna"), vibe: "Stylish and smooth" },
  { style: "Bold sans", sample: sansBold("RushKing"), vibe: "Clean and easy to read" },
  { style: "Small caps", sample: smallCaps("ghost"), vibe: "Calm and minimal" },
  { style: "Monospace", sample: monospace("NightByte"), vibe: "Hacker or retro" },
];

const PLATFORMS: { platform: string; styled: string; plain: string }[] = [
  { platform: "Discord", styled: "Display name and server nicknames", plain: "Username (lowercase letters, numbers, _ and .)" },
  { platform: "Steam", styled: "Profile name", plain: "Account name used to sign in" },
  { platform: "Free Fire / PUBG Mobile", styled: "In-game nickname (many symbols work)", plain: "Check the preview: some characters are blocked" },
  { platform: "Roblox", styled: "Display name (limited)", plain: "Username (letters, numbers, one underscore)" },
  { platform: "Xbox", styled: "Usually none", plain: "Gamertag (up to 12 letters, numbers and spaces)" },
  { platform: "PlayStation", styled: "Usually none", plain: "Online ID (3 to 16 letters, numbers, - and _)" },
];

export default function GamerTagsPost() {
  if (!post) notFound();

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
          { name: "Create unique gamer tags", path },
        ]}
        title={post.title}
        intro="A great gamer tag is short, easy to remember and looks like nobody else's. Here is a simple five-step way to build one with a font generator, from the first idea to a tag that works on your platform."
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
            Your gamer tag shows up in the lobby, the kill feed, the scoreboard and every clip you share. Thousands of players
            are called &ldquo;Shadow&rdquo; or &ldquo;Sniper&rdquo;, so a plain name gets lost. A font generator helps you
            stand out without picking a name nobody can read: you keep a strong, simple word and give it a look that is yours.
          </p>

          <Callout icon={Lightbulb} title="The short answer">
            Pick a short base name, type it into a <Link href="/">font generator</Link>, choose one style that fits your vibe,
            add one symbol or frame, and check that the result fits your platform&apos;s rules. Keep a plain version of the
            same name for usernames that only accept normal letters.
          </Callout>

          <h2 id="what-makes-a-good-tag">What makes a gamer tag unique</h2>
          <p>Before styling anything, make sure the name itself is strong. The best tags have four things in common:</p>
          <ul>
            <li>
              <strong>Short:</strong> one or two words, usually under 12 letters, so it fits every scoreboard.
            </li>
            <li>
              <strong>Sayable:</strong> teammates can call it out on voice chat without spelling it.
            </li>
            <li>
              <strong>Readable:</strong> it still makes sense after you style it.
            </li>
            <li>
              <strong>Yours:</strong> it is not a copy of a famous player or streamer.
            </li>
          </ul>

          <h2 id="step-1">Step 1: Choose a strong base name</h2>
          <Figure
            src={ideasArt}
            alt="Five glowing puzzle pieces showing a wolf, a sword, a raven, a storm cloud and a fox, ideas that combine into gamer tag names"
            caption={
              <>
                Get name ideas from the <Link href="/gaming-names">gaming name generators</Link>
              </>
            }
          />
          <p>Start with plain letters. These simple formulas make it easy to find a name that sounds good:</p>
          <div className={table}>
            <table className="w-full text-[0.9rem] sm:text-[0.95rem]">
              <thead className="border-b border-line bg-paper">
                <tr>
                  <th className={th}>Formula</th>
                  <th className={th}>Examples</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {FORMULAS.map((f) => (
                  <tr key={f.formula}>
                    <td className={`${td} font-semibold text-ink`}>{f.formula}</td>
                    <td className={`${td} text-body`}>{f.examples}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Stuck? Type a word you like into one of our generators for{" "}
            <Link href="/gaming-names/free-fire">Free Fire</Link>, <Link href="/gaming-names/pubg-bgmi">PUBG and BGMI</Link>,{" "}
            <Link href="/gaming-names/fortnite">Fortnite</Link> or <Link href="/gaming-names/roblox">Roblox</Link>. They build
            dozens of name ideas around it.
          </p>

          <h2 id="step-2">Step 2: Pick a font style that fits your vibe</h2>
          <Figure
            src={stylesArt}
            alt="Six glass tiles showing the letter G in different styles: gothic, double struck, cursive, bold sans, serif and pixel"
            caption={
              <>
                Compare every style at once in the <Link href="/">font generator</Link>
              </>
            }
          />
          <p>
            Now type your base name into the <Link href="/">font generator</Link>. Every style appears at once, so you can
            compare them side by side. Pick the one that matches how you play:
          </p>
          <div className={table}>
            <table className="w-full text-[0.9rem] sm:text-[0.95rem]">
              <thead className="border-b border-line bg-paper">
                <tr>
                  <th className={th}>Style</th>
                  <th className={th}>Example</th>
                  <th className={th}>Vibe</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {STYLES.map((s) => (
                  <tr key={s.style}>
                    <td className={`${td} font-semibold text-ink`}>{s.style}</td>
                    <td className={`${td} text-ink`}>
                      <span className="glyph text-lg">{s.sample}</span>
                    </td>
                    <td className={`${td} text-body`}>{s.vibe}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Want something darker? The <Link href="/fonts/gothic-fonts">gothic fonts</Link> and{" "}
            <Link href="/fonts/glitch-text">glitch text</Link> pages show only those styles. For a sharp, readable look, try{" "}
            <Link href="/fonts/bold-text">bold text</Link>.
          </p>

          <h2 id="step-3">Step 3: Add symbols, but only one or two</h2>
          <p>
            A single symbol or frame turns a styled name into a signature. Pick one family and stick to it:
          </p>
          <ul>
            <li>Frames: ꧁ ꧂, 『 』, 【 】 around the name.</li>
            <li>Gaming: ☠ ⚔ ⚡ ✪ before or after it.</li>
            <li>Royal: ♛ ♚ for a king or queen feel.</li>
            <li>Tiny tags: ᴾᴿᴼ, ᴳᵒᵈ or ʸᵀ as a small title.</li>
          </ul>
          <p>Here is how one base name changes with each step:</p>
          <Example>Shadow</Example>
          <Example>{boldFraktur("Shadow")}</Example>
          <Example>꧁༒ {boldFraktur("Shadow")} ༒꧂</Example>
          <p>
            Copy frames and gaming symbols from the <Link href="/symbols/name-symbols">name symbols</Link> page, crowns from{" "}
            <Link href="/symbols/crowns">crown symbols</Link>, or wrap your name in ready-made frames with the{" "}
            <Link href="/text-decorator">text decorator</Link>.
          </p>

          <h2 id="step-4">Step 4: Check your platform&apos;s rules</h2>
          <Figure
            src={platformsArt}
            alt="A monitor, a game console, a phone and a chat bubble, each with a name bar marked by a green check or a yellow warning sign"
            caption={
              <>
                Check the real length with the <Link href="/text-tools/character-counter">character counter</Link>
              </>
            }
          />
          <p>
            Styled letters are Unicode characters, and every platform treats them differently. Most games have two name
            fields: a display name that accepts styled text, and a username or ID that only takes plain letters.
          </p>
          <div className={table}>
            <table className="w-full text-[0.9rem] sm:text-[0.95rem]">
              <thead className="border-b border-line bg-paper">
                <tr>
                  <th className={th}>Platform</th>
                  <th className={th}>Where styled text can go</th>
                  <th className={th}>Plain letters only</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {PLATFORMS.map((p) => (
                  <tr key={p.platform}>
                    <td className={`${td} font-semibold text-ink`}>{p.platform}</td>
                    <td className={`${td} text-body`}>{p.styled}</td>
                    <td className={`${td} text-body`}>{p.plain}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Rules change with updates, so treat this as a guide and check the name screen before you confirm. Length matters
            too: some styled letters and symbols count as two characters (here is{" "}
            <Link href="/blog/why-styled-names-use-more-characters">why styled names use more characters</Link>). Paste
            your tag into the{" "}
            <Link href="/text-tools/character-counter">character counter</Link> to see how long it really is.
          </p>

          <h2 id="step-5">Step 5: Test it before you commit</h2>
          <p>Some name changes cost coins or diamonds, so test first:</p>
          <ol>
            <li>Paste the tag into a chat app or notes and send it to a friend on another phone.</li>
            <li>Check that no letter shows as an empty box. If one does, pick a more common style or symbol.</li>
            <li>Read it out loud. If teammates can&apos;t say it, simplify it.</li>
            <li>Paste it into the game&apos;s name box and look at the preview before you confirm.</li>
          </ol>
          <p>
            Changing a Free Fire name? Our <Link href="/blog/how-to-change-free-fire-name">Free Fire name change guide</Link>{" "}
            walks through the steps and the cost.
          </p>

          <h2 id="examples">Gamer tag ideas to copy</h2>
          <Figure
            src={examplesArt}
            alt="An empty winged name frame with a crown above a glowing game controller, surrounded by a skull, crossed swords and lightning bolts"
            caption={
              <>
                Frame your tag with <Link href="/symbols/name-symbols">name symbols ꧁꧂</Link>
              </>
            }
          />
          <p>Swap in your own word and keep the style:</p>
          <Example>꧁☠ {boldFraktur("Reaper")} ☠꧂</Example>
          <Example>⚡ {doubleStruck("VOLT")} ⚡</Example>
          <Example>♛ {boldScript("Queen")} {smallCaps("mia")}</Example>
          <Example>
            {sansBold("NightByte")} {superscript("pro")}
          </Example>
          <Example>『 {smallCaps("ghost")} 』</Example>
          <Example>⚔ {monospace("StormFox")} ⚔</Example>

          <h2 id="mistakes">Mistakes to avoid</h2>
          <Callout icon={AlertTriangle} title="Keep your tag easy to find">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Too many styles:</strong> mixing three fonts and five symbols makes a tag look messy. One style and one
                symbol family is enough.
              </li>
              <li>
                <strong>Unreadable letters:</strong> heavy glitch or rare alphabets look cool but nobody can type or search
                them.
              </li>
              <li>
                <strong>No plain version:</strong> friends search and mention you in plain letters. Keep the same word in your
                username so they can find you.
              </li>
              <li>
                <strong>Copying someone:</strong> using a famous player&apos;s name, even in a different font, can get you
                reported for impersonation.
              </li>
              <li>
                <strong>Offensive words:</strong> games block them even when they are hidden in styled letters, and you may
                lose the coins you spent.
              </li>
            </ul>
          </Callout>

          <h2 id="summary">Quick recap</h2>
          <ul>
            <li>Start with a short, sayable base name.</li>
            <li>Style it with one font that matches your vibe.</li>
            <li>Add one symbol or frame, not five.</li>
            <li>Check which name field accepts styled text on your platform, and watch the length.</li>
            <li>Test on another device before you pay for a name change.</li>
          </ul>
        </article>

        <aside className="mt-10 max-w-3xl rounded-[1.5rem] bg-navy p-6 text-white sm:p-8">
          <p className="flex items-center gap-2 text-xl font-extrabold">
            <Gamepad2 className="size-5 text-[#c4abff]" aria-hidden="true" />
            Build your gamer tag
          </p>
          <p className="mt-2 text-white/80">Type your name and get gaming styles and symbols to copy.</p>
          <Link
            href="/gaming-names"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-bold text-white transition-colors hover:bg-[#7a45f0]"
          >
            Open the gaming name generators
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </aside>

        <nav aria-labelledby="keep-reading" className="mt-10 max-w-3xl">
          <h2 id="keep-reading" className="text-lg font-bold text-ink">
            Keep exploring
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {[
              { href: "/gaming-names", label: "Gaming name generators" },
              { href: "/symbols/name-symbols", label: "Name symbols ꧁꧂" },
              { href: "/blog/cool-fonts-for-gaming-names", label: "Cool fonts for gaming names" },
              { href: "/blog/how-to-change-free-fire-name", label: "How to change your Free Fire name" },
              { href: "/social-media/discord", label: "Discord fonts" },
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
