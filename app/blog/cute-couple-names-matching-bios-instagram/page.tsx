import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, CalendarDays, Clock, Heart, Lightbulb, UserRound } from "lucide-react";
import Container from "@/components/Container";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { formatPostDate, getPost } from "@/data/blog";
import { boldScript, sansItalic, script, smallCaps, superscript } from "@/lib/fonts";
import { blogPostingJsonLd, buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import biosArt from "@/public/images/blog/couple-bios.webp";
import namesArt from "@/public/images/blog/couple-names.webp";
import symbolsArt from "@/public/images/blog/couple-symbols.webp";

const SLUG = "cute-couple-names-matching-bios-instagram";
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
        className="h-auto w-full rounded-[1.25rem] border border-line shadow-[var(--shadow-card)]"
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

/** A ready-made line people can copy, shown as a small card. */
function Example({ children }: { children: React.ReactNode }) {
  return (
    <p className="not-prose my-2 rounded-xl border border-line bg-surface px-4 py-3 text-ink">
      <span className="glyph">{children}</span>
    </p>
  );
}

/** Two bios meant to be used together, one for each partner. */
function BioPair({ a, b }: { a: React.ReactNode; b: React.ReactNode }) {
  return (
    <div className="not-prose my-3 grid gap-2 sm:grid-cols-2">
      {[a, b].map((bio, i) => (
        <p key={i} className="rounded-xl border border-line bg-surface px-4 py-3 text-ink">
          <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted">Partner {i + 1}</span>
          <span className="glyph">{bio}</span>
        </p>
      ))}
    </div>
  );
}

const table = "not-prose my-6 overflow-x-auto rounded-[var(--radius-card)] border border-line bg-surface";
const th = "px-3 py-2.5 sm:px-4 text-left text-xs font-bold uppercase tracking-wider text-muted";
const td = "px-3 py-3 sm:px-4 text-left align-top";

const NAME_STYLES: { idea: string; sample: string; vibe: string }[] = [
  { idea: "Names with a heart", sample: `${script("Ali")} ♡ ${script("Sara")}`, vibe: "Classic and sweet" },
  { idea: "Forever sign", sample: `${smallCaps("ayan")} ∞ ${smallCaps("zoya")}`, vibe: "Calm, “forever” feel" },
  { idea: "Initials only", sample: `${boldScript("H")} ❥ ${boldScript("N")}`, vibe: "Private and minimal" },
  { idea: "Names and a date", sample: `${sansItalic("Leo & Mia")} · 14.02.24`, vibe: "Personal, marks your day" },
  { idea: "Tiny extra", sample: `Mia ${superscript("and leo")} ♡`, vibe: "Soft and playful" },
];

export default function CoupleNamesPost() {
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
          { name: "Couple names and matching bios", path },
        ]}
        title={post.title}
        intro="Two names, one heart in the middle, and bios that finish each other's sentences. Here are cute couple names and matching Instagram bios you can copy, plus how to style them in a minute."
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
            Matching profiles are one of the sweetest trends on Instagram. One partner&apos;s bio starts a line and the
            other&apos;s finishes it, or both names sit side by side with a little heart between them. It takes two minutes
            to set up, and you don&apos;t need any special app. You only need a few styled letters and the right symbols.
          </p>

          <Callout icon={Lightbulb} title="The short answer">
            Type both names into the <Link href="/names/couple">couple name generator</Link>, copy the style you both like
            and paste it into your bios. Then pick a matching bio pair from this post, add the same symbol to both, and keep
            your @ usernames in plain letters.
          </Callout>

          <h2 id="couple-name-ideas">Cute couple name ideas</h2>
          <Figure
            src={namesArt}
            alt="Three glass name tags, each with two cursive names joined by a different symbol: a pink heart, a gold infinity sign, and a heart lock with a key"
            caption={
              <>
                Join your names in many styles with the <Link href="/names/couple">couple name generator</Link>
              </>
            }
          />
          <p>
            A couple name is usually your two first names (or initials) joined by a symbol. The symbol sets the mood: a
            heart feels sweet, the infinity sign feels serious, and a date makes it personal. Here are five easy patterns:
          </p>
          <div className={table}>
            <table className="w-full text-[0.9rem] sm:text-[0.95rem]">
              <thead className="border-b border-line bg-paper">
                <tr>
                  <th className={th}>Idea</th>
                  <th className={th}>Example</th>
                  <th className={th}>Vibe</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {NAME_STYLES.map((s) => (
                  <tr key={s.idea}>
                    <td className={`${td} font-semibold text-ink`}>{s.idea}</td>
                    <td className={`${td} text-ink`}>
                      <span className="glyph text-lg">{s.sample}</span>
                    </td>
                    <td className={`${td} text-body`}>{s.vibe}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>A few more ready-made couple names to copy and change:</p>
          <Example>
            {script("Hamza")} 💞 {script("Noor")}
          </Example>
          <Example>
            ⋆ {smallCaps("you & me")} ⋆ {smallCaps("since 2023")}
          </Example>
          <Example>
            🔐 {boldScript("Rayan")} · {boldScript("Inaya")} 🔑
          </Example>
          <Example>
            {sansItalic("Mr")} ♡ {sansItalic("Mrs")} {smallCaps("khan")}
          </Example>
          <p>
            Want more? The <Link href="/names/couple">couple name generator</Link> joins your two names in many styles at
            once and shows both orders, so you can choose whose name goes first.
          </p>

          <h2 id="matching-bios">Matching bios for Instagram</h2>
          <Figure
            src={biosArt}
            alt="Two phone profiles fitting together like puzzle pieces, one bio with a golden sun and the other with a crescent moon, joined by a glowing line and a heart"
            caption={
              <>
                Check your bio length with the <Link href="/text-tools/character-counter">character counter</Link>
              </>
            }
          />
          <p>
            Matching bios work best when each one makes sense alone but feels complete next to the other. Copy a pair, swap
            in your names and keep the same symbol in both.
          </p>

          <h3>Sweet and simple</h3>
          <BioPair a={<>{smallCaps("her favourite person")} ♡</>} b={<>{smallCaps("his favourite person")} ♡</>} />
          <BioPair a={<>{script("taken by")} @sara ♡</>} b={<>{script("taken by")} @ali ♡</>} />

          <h3>Two halves of one line</h3>
          <BioPair a={<>{sansItalic("you're my sunshine")} ☀︎</>} b={<>{sansItalic("and you're my moon")} ☾</>} />
          <BioPair a={<>🔐 {smallCaps("the lock")}</>} b={<>🔑 {smallCaps("the key")}</>} />
          <BioPair a={<>{smallCaps("1/2")} ❥</>} b={<>{smallCaps("2/2")} ❥</>} />

          <h3>With your anniversary</h3>
          <BioPair a={<>∞ {smallCaps("since")} 14.02.24 ∞</>} b={<>∞ {smallCaps("since")} 14.02.24 ∞</>} />
          <BioPair a={<>{script("day one")} ♡ 03.08.22</>} b={<>{script("still day one")} ♡ 03.08.22</>} />

          <h3>Long distance</h3>
          <BioPair a={<>{smallCaps("lahore")} ✈︎ {smallCaps("london")} ♡</>} b={<>{smallCaps("london")} ✈︎ {smallCaps("lahore")} ♡</>} />
          <BioPair a={<>{sansItalic("different time zones")} 🌙</>} b={<>{sansItalic("same heart")} ☀︎</>} />

          <p>
            Instagram bios can be up to 150 characters, and some styled letters and emoji count as two. Check your bio in
            the <Link href="/text-tools/character-counter">character counter</Link> before you save, or build a fuller bio
            with the <Link href="/#bio-generator">bio generator</Link>.
          </p>

          <h2 id="symbols">Best symbols for couples</h2>
          <Figure
            src={symbolsArt}
            alt="Three glass trays of 3D symbols: pink, red, pearl and gold hearts; a gold infinity sign, heart lock, key and diamond ring; and a golden sun, silver moon and stars"
            caption={
              <>
                Copy <Link href="/symbols/hearts">hearts</Link>, <Link href="/symbols/stars-arrows">stars</Link> and{" "}
                <Link href="/symbols/emoji-symbols">emoji symbols</Link>
              </>
            }
          />
          <p>
            Symbols are what make a couple name feel finished. Pick one and use it in both profiles, so people can see at a
            glance that you match:
          </p>
          <ul>
            <li>
              Hearts: ♡ ❤︎ ❥ 💞 💕 🫶. See all <Link href="/symbols/hearts">heart symbols</Link>.
            </li>
            <li>Forever and together: ∞ 🔐 🔑 💍 👫.</li>
            <li>
              Sun and moon pairs: ☀︎ ☾ ✨ ⋆. Great for “two halves” bios. See{" "}
              <Link href="/symbols/stars-arrows">star symbols</Link>.
            </li>
            <li>
              Royal pairs: ♔ ♕ for king and queen. See <Link href="/symbols/crowns">crown symbols</Link>.
            </li>
          </ul>
          <p>
            Prefer colourful pictures? The <Link href="/symbols/emoji-symbols">emoji symbols</Link> page has hearts,
            flowers and sparkles to copy in one tap.
          </p>

          <h2 id="fonts">Which fonts look best for couple names</h2>
          <p>Soft, flowing styles suit couple names. These three work well in most apps:</p>
          <ul>
            <li>
              <strong>Cursive script</strong> ({script("Sara")}): romantic and elegant. Try the{" "}
              <Link href="/fonts/cursive-fonts">cursive font generator</Link>.
            </li>
            <li>
              <strong>Small caps</strong> ({smallCaps("sara")}): calm and easy to read, good for whole bio lines. See{" "}
              <Link href="/fonts/small-text">small text</Link>.
            </li>
            <li>
              <strong>Aesthetic styles</strong>: dreamy looks for a soft profile. See{" "}
              <Link href="/fonts/aesthetic-fonts">aesthetic fonts</Link>.
            </li>
          </ul>
          <p>
            Use the same font for both names. Two different fonts side by side look messy instead of matching. For every
            style in one place, open the <Link href="/fonts/instagram-fonts">Instagram fonts</Link> page.
          </p>

          <h2 id="how-to">How to set up matching profiles, step by step</h2>
          <ol>
            <li>
              Open the <Link href="/names/couple">couple name generator</Link> and type both names.
            </li>
            <li>Pick a style together and tap copy.</li>
            <li>
              On Instagram, go to <strong>Edit profile</strong> and paste it into the <strong>Name</strong> field.
            </li>
            <li>Choose a bio pair from above, paste it into the Bio field, and change the names or date.</li>
            <li>Ask your partner to do the same with their half, then save and compare your profiles side by side.</li>
          </ol>

          <h2 id="tips">Keep it sweet and safe</h2>
          <Callout icon={AlertTriangle} title="A few things to watch">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Usernames stay plain:</strong> the @ handle only accepts letters, numbers, dots and underscores.
                Something like <code>ali.and.sara</code> works; styled letters don&apos;t.
              </li>
              <li>
                <strong>Searchability:</strong> people searching your real name may not find a fully styled one. Keep at
                least one name in plain letters.
              </li>
              <li>
                <strong>Name changes:</strong> Instagram limits how often you can change your name, so decide together
                before you switch.
              </li>
              <li>
                <strong>Privacy:</strong> an anniversary date is cute, but skip full birthdays, addresses or other details
                strangers could misuse.
              </li>
              <li>
                <strong>Hashtags plain:</strong> a styled hashtag is a different word to Instagram and won&apos;t link to
                the normal tag.
              </li>
            </ul>
          </Callout>

          <h2 id="summary">Quick recap</h2>
          <ul>
            <li>Join both names or initials with one symbol: ♡ for sweet, ∞ for forever, a date for personal.</li>
            <li>Matching bios should make sense alone and feel complete together.</li>
            <li>Use the same font and the same symbol in both profiles.</li>
            <li>Keep bios under 150 characters and @ usernames in plain letters.</li>
            <li>Share love, not private details.</li>
          </ul>
        </article>

        <aside className="mt-10 max-w-3xl rounded-[1.5rem] bg-navy p-6 text-white sm:p-8">
          <p className="flex items-center gap-2 text-xl font-extrabold">
            <Heart className="size-5 text-[#c4abff]" aria-hidden="true" />
            Make your couple name
          </p>
          <p className="mt-2 text-white/80">Type two names and copy them joined with hearts in many styles.</p>
          <Link
            href="/names/couple"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-bold text-white transition-colors hover:bg-[#7a45f0]"
          >
            Open the couple name generator
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </aside>

        <nav aria-labelledby="keep-reading" className="mt-10 max-w-3xl">
          <h2 id="keep-reading" className="text-lg font-bold text-ink">
            Keep exploring
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {[
              { href: "/names/couple", label: "Couple name generator" },
              { href: "/symbols/hearts", label: "Heart symbols" },
              { href: "/fonts/instagram-fonts", label: "Instagram fonts" },
              { href: "/blog/aesthetic-fonts-for-names-bios-captions", label: "Aesthetic fonts for names and bios" },
              { href: "/text-tools/character-counter", label: "Character counter" },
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
