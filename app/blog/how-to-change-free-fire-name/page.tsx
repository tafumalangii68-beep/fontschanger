import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, CalendarDays, Clock, Gamepad2, Lightbulb, UserRound } from "lucide-react";
import Container from "@/components/Container";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { formatPostDate, getPost } from "@/data/blog";
import { boldFraktur, boldScript, doubleStruck, smallCaps, superscript } from "@/lib/fonts";
import { blogPostingJsonLd, buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import costArt from "@/public/images/blog/freefire-cost.webp";
import stepsArt from "@/public/images/blog/freefire-steps.webp";
import symbolsArt from "@/public/images/blog/freefire-symbols.webp";

const SLUG = "how-to-change-free-fire-name";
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

/** A ready-made name people can copy, shown as a small card. */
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

const STYLES: { name: string; sample: string; vibe: string }[] = [
  { name: "Gothic bold", sample: boldFraktur("Shadow"), vibe: "Dark and dangerous" },
  { name: "Bold cursive", sample: boldScript("Queen"), vibe: "Stylish and elegant" },
  { name: "Double struck", sample: doubleStruck("KILLER"), vibe: "Sharp and graphic" },
  { name: "Small caps", sample: smallCaps("sniper"), vibe: "Clean and easy to read" },
  { name: "Tiny tag", sample: `Ali${superscript("pro")}`, vibe: "Adds a small title" },
];

const REJECTED: { problem: string; fix: string }[] = [
  { problem: "“Name already exists”", fix: "Someone has it. Add a symbol, a number or a tiny tag like ᴾᴿᴼ." },
  { problem: "The box stops accepting letters", fix: "You hit the length limit. Use fewer symbols or a shorter name." },
  { problem: "Some characters show as boxes", fix: "The game has no font for them. Pick a more common symbol like ★ or ♛." },
  { problem: "“Invalid name” or “contains sensitive words”", fix: "Remove rude words or words that look like them, even inside symbols." },
];

export default function FreeFireNamePost() {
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
          { name: "How to change your Free Fire name", path },
        ]}
        title={post.title}
        intro="Changing your Free Fire name takes less than a minute, but a name change isn't free, so it pays to get it right the first time. Here is how to change it, what it costs, and how to make a stylish name that the game accepts."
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
            Your nickname is the first thing other players see in the lobby, the kill feed and your guild list. A plain name
            is easy to forget. A name with a cool font and the right symbol, like ꧁༒ {boldFraktur("Shadow")} ༒꧂, gets
            noticed. The good news: you can make one in a minute and paste it straight into the game.
          </p>

          <Callout icon={Lightbulb} title="The short answer">
            Open Free Fire, tap your profile, tap the edit (pencil) icon next to your name, type or paste your new name, and
            pay with a <strong>Name Change Card</strong> or diamonds. To make it stylish, create it first in the{" "}
            <Link href="/gaming-names/free-fire">Free Fire name generator</Link>, then copy and paste it.
          </Callout>

          <h2 id="how-to-change">How to change your Free Fire name, step by step</h2>
          <Figure
            src={stepsArt}
            alt="Three phone screens showing the Free Fire name change steps: tap your profile, tap the pencil edit icon, then confirm with diamonds"
            caption={
              <>
                Make your new name first with the <Link href="/gaming-names/free-fire">Free Fire name generator</Link>
              </>
            }
          />
          <ol>
            <li>Open Free Fire and wait for the lobby to load.</li>
            <li>Tap your profile picture or banner in the top-left corner.</li>
            <li>Tap the edit (pencil) icon next to your nickname.</li>
            <li>Delete the old name and type or paste the new one.</li>
            <li>Choose how to pay: a Name Change Card if you have one, or diamonds.</li>
            <li>Check the name one last time and confirm.</li>
          </ol>
          <p>
            The menu layout can move a little between updates, but the edit icon is always on your profile screen, next to
            your name.
          </p>

          <h2 id="cost">How much does a name change cost?</h2>
          <Figure
            src={costArt}
            alt="A gold Free Fire name change card with a pencil icon next to a pile of blue diamonds on a purple stand"
          />
          <p>
            Without a card, a name change costs diamonds. At the time of writing, the price is usually around{" "}
            <strong>390 diamonds</strong>, but Garena can change it, so check the price on the confirm screen before you
            pay.
          </p>
          <p>
            A <strong>Name Change Card</strong> lets you change your name without spending diamonds. Cards show up from time
            to time as rewards in events, so it is worth checking your vault before you pay with diamonds.
          </p>
          <Callout icon={AlertTriangle} title="Get it right before you pay">
            Paste your new name into a notes app or chat first and check how it looks. Once you confirm in the game, changing
            it again costs another card or more diamonds.
          </Callout>

          <h2 id="stylish-name">How to make a stylish Free Fire name</h2>
          <p>
            Free Fire doesn&apos;t have a font option, but it accepts many Unicode characters. That means you can make your
            name in another style outside the game and paste it in:
          </p>
          <ol>
            <li>
              Open the <Link href="/gaming-names/free-fire">Free Fire name generator</Link> and type your name.
            </li>
            <li>Pick a style and tap copy.</li>
            <li>
              Optional: add a frame from our <Link href="/symbols/name-symbols">name symbols</Link> page, like ꧁ ꧂ or ★彡 彡★.
            </li>
            <li>Paste the finished name into the Free Fire name box.</li>
          </ol>
          <p>These font styles look great in Free Fire:</p>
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
                  <tr key={s.name}>
                    <td className={`${td} font-semibold text-ink`}>{s.name}</td>
                    <td className={`${td} text-ink`}>
                      <span className="glyph text-lg">{s.sample}</span>
                    </td>
                    <td className={`${td} text-body`}>{s.vibe}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 id="name-ideas">Free Fire name ideas to copy</h2>
          <p>Copy one of these and swap in your own name:</p>
          <Example>꧁༒ {boldFraktur("Shadow")} ༒꧂</Example>
          <Example>★彡 {boldScript("Lucky")} 彡★</Example>
          <Example>乂 {doubleStruck("KILLER")} 乂</Example>
          <Example>
            『♛』{boldScript("Queen")}
          </Example>
          <Example>
            ᴾᴿᴼ {smallCaps("ayan")} ツ
          </Example>
          <Example>☠ {boldFraktur("Venom")} ☠</Example>
          <p>
            For hundreds more, try the <Link href="/gaming-names/free-fire">Free Fire name generator</Link>, which builds
            names with symbols around whatever you type.
          </p>

          <h2 id="symbols">Best symbols for Free Fire names</h2>
          <Figure
            src={symbolsArt}
            alt="Three glass trays of symbols for Free Fire names: gold wing frames, a skull with crossed swords, lightning and a star, and gold and silver crowns"
            caption={
              <>
                Copy <Link href="/symbols/name-symbols">name symbols ꧁꧂</Link> and{" "}
                <Link href="/symbols/crowns">crown symbols ♛</Link>
              </>
            }
          />
          <ul>
            <li>
              Frames: ꧁ ꧂ ༺ ༻ 『 』. See all <Link href="/symbols/name-symbols">name symbols</Link>.
            </li>
            <li>Gaming: ☠ ⚔ ✪ ⚡ 乂 彡.</li>
            <li>
              Crowns: ♛ ♚ for a royal look. See <Link href="/symbols/crowns">crown symbols</Link>.
            </li>
            <li>Tiny tags: ᴾᴿᴼ ᴳᵒᵈ ᴷᶦⁿᵍ for a small title before or after your name.</li>
          </ul>
          <p>
            Every symbol counts towards the name length limit, so one frame and one styled word is usually the most you can
            fit.
          </p>

          <h2 id="invisible-name">Can you have an invisible name in Free Fire?</h2>
          <p>
            Some players use an invisible character so their name looks blank. Whether Free Fire accepts it changes with
            updates. If you want to try, copy the Hangul filler (U+3164) from our{" "}
            <Link href="/symbols/invisible-character#blank-names">invisible character</Link> page and test it before you pay.
            Keep in mind that a blank name makes it hard for friends to find and invite you.
          </p>

          <h2 id="rejected">Why Free Fire rejects a name, and how to fix it</h2>
          <div className={table}>
            <table className="w-full text-[0.9rem] sm:text-[0.95rem]">
              <thead className="border-b border-line bg-paper">
                <tr>
                  <th className={th}>Problem</th>
                  <th className={th}>Fix</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {REJECTED.map((r) => (
                  <tr key={r.problem}>
                    <td className={`${td} font-semibold text-ink`}>{r.problem}</td>
                    <td className={`${td} text-body`}>{r.fix}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 id="tips">Tips before you change your name</h2>
          <ul>
            <li>Keep part of your name readable, so squad mates and guild members can find you.</li>
            <li>Test the name in a chat app first to see if any character shows as a box.</li>
            <li>Don&apos;t copy a famous player&apos;s or streamer&apos;s name. Impersonating someone can get you reported.</li>
            <li>Save your new name somewhere, so you can paste it again in other games.</li>
          </ul>

          <h2 id="summary">Quick recap</h2>
          <ul>
            <li>Profile → edit (pencil) icon → new name → pay with a Name Change Card or diamonds.</li>
            <li>Without a card, a change usually costs around 390 diamonds; check the price before you confirm.</li>
            <li>Make a stylish name with a font generator and symbols, then paste it in.</li>
            <li>Watch the length limit, and test for boxes before you pay.</li>
          </ul>
        </article>

        <aside className="mt-10 max-w-3xl rounded-[1.5rem] bg-navy p-6 text-white sm:p-8">
          <p className="flex items-center gap-2 text-xl font-extrabold">
            <Gamepad2 className="size-5 text-[#c4abff]" aria-hidden="true" />
            Make your Free Fire name
          </p>
          <p className="mt-2 text-white/80">Type your name and copy it with stylish fonts and symbols.</p>
          <Link
            href="/gaming-names/free-fire"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-bold text-white transition-colors hover:bg-[#7a45f0]"
          >
            Open the Free Fire name generator
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </aside>

        <nav aria-labelledby="keep-reading" className="mt-10 max-w-3xl">
          <h2 id="keep-reading" className="text-lg font-bold text-ink">
            Keep exploring
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {[
              { href: "/gaming-names/free-fire", label: "Free Fire name generator" },
              { href: "/symbols/name-symbols", label: "Name symbols ꧁꧂" },
              { href: "/gaming-names/pubg-bgmi", label: "PUBG / BGMI names" },
              { href: "/blog/cool-fonts-for-gaming-names", label: "Cool fonts for gaming names" },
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
