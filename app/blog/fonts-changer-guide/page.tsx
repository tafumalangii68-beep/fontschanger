import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, CalendarDays, Clock, Lightbulb, UserRound, WandSparkles } from "lucide-react";
import Container from "@/components/Container";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { formatPostDate, getPost } from "@/data/blog";
import { bold, boldFraktur, bubbles, script, smallCaps, upsideDown } from "@/lib/fonts";
import { blogPostingJsonLd, buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import appsArt from "@/public/images/blog/guide-apps.webp";
import stepsArt from "@/public/images/blog/guide-steps.webp";
import stylesArt from "@/public/images/blog/guide-styles.webp";
import toolsArt from "@/public/images/blog/guide-tools.webp";

const SLUG = "fonts-changer-guide";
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

/** An illustration inside the article, never stretched past its real size. */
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

const CATEGORIES: { name: string; sample: string; use: string }[] = [
  { name: "Cursive", sample: script("Hello"), use: "Names and soft, elegant lines" },
  { name: "Bold", sample: bold("Hello"), use: "Headings and words that need to stand out" },
  { name: "Fancy", sample: boldFraktur("Hello"), use: "Old English, double struck and other show-off styles" },
  { name: "Small", sample: smallCaps("hello"), use: "Calm bios and tiny extras" },
  { name: "Enclosed", sample: bubbles("Hello"), use: "Bubble and square letters" },
  { name: "Upside down", sample: upsideDown("Hello"), use: "Jokes and playful posts" },
];

const PLACES: { app: string; href: string; label: string }[] = [
  { app: "Instagram", href: "/fonts/instagram-fonts", label: "Instagram fonts" },
  { app: "WhatsApp", href: "/social-media/whatsapp", label: "WhatsApp stylish text" },
  { app: "YouTube", href: "/social-media/youtube", label: "YouTube channel fonts" },
  { app: "Facebook", href: "/social-media/facebook", label: "Facebook fonts and bio" },
  { app: "X (Twitter)", href: "/social-media/twitter-x", label: "Twitter (X) fonts" },
  { app: "LinkedIn", href: "/social-media/linkedin", label: "LinkedIn bold and italic text" },
  { app: "Snapchat and Telegram", href: "/social-media/snapchat-telegram", label: "Snapchat and Telegram fonts" },
  { app: "Games", href: "/gaming-names", label: "Stylish gaming names" },
];

export default function FontsChangerGuidePost() {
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
          { name: "Fonts Changer guide", path },
        ]}
        title={post.title}
        intro="Everything Fonts Changer can do, in one place: how to change your text style, find the right font fast, decorate it with symbols and paste it into any app."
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
            Most apps don&apos;t let you pick a font. Instagram, WhatsApp, TikTok and games all show your text in their
            own typeface. Fonts Changer gets around that: it turns your words into styled letters like{" "}
            <span className="glyph">{script("these")}</span> or <span className="glyph">{bold("these")}</span>, which you
            can copy and paste anywhere. It is free, works on phones and computers, and needs no sign-up or app.
          </p>

          <Callout icon={Lightbulb} title="The short answer">
            Open the <Link href="/">font generator</Link>, type your text, tap the style you like to copy it, and paste
            it into your app. That&apos;s it. The rest of this guide shows the extra tools that help you find the
            perfect style and make it look even better.
          </Callout>

          <h2 id="how-it-works">How Fonts Changer works</h2>
          <p>
            Fonts Changer doesn&apos;t change a font setting. It swaps each letter for a look-alike Unicode character,
            such as a bold 𝐀 or a script 𝒜. Because these are real characters and not formatting, they stay styled when
            you paste them into another app. Letters with no styled version, like emoji or accented letters, stay as
            they are. For the full story, read{" "}
            <Link href="/blog/how-fancy-font-generators-work">how fancy font generators work</Link>.
          </p>
          <p>
            Your text never leaves your device. The styles are made right in your browser, so nothing you type is sent
            to us or saved on a server.
          </p>

          <h2 id="basics">The basics in four steps</h2>
          <Figure
            src={stepsArt}
            alt="Four steps on glass panels joined by gold arrows: hands typing on a keyboard, style tiles under a magnifying glass, a finger tapping a copy button with a check mark, and a phone with a paste bubble"
            caption={
              <>
                Try it now in the <Link href="/">font generator</Link>
              </>
            }
          />
          <ol>
            <li>
              <strong>Type your text.</strong> Write a name, a bio line or a short message in the box at the top of the{" "}
              <Link href="/">home page</Link>. Every style updates as you type.
            </li>
            <li>
              <strong>Find a style.</strong> Scroll the list, or use the filters and search to narrow it down.
            </li>
            <li>
              <strong>Tap to copy.</strong> Tap a preview or its Copy button. A check mark tells you it worked.
            </li>
            <li>
              <strong>Paste anywhere.</strong> Press and hold in any text box in your app and choose Paste.
            </li>
          </ol>

          <h2 id="find-a-style">Find the right style fast</h2>
          <p>
            There are more than 50 styles, so the generator gives you a few ways to find the one you want without
            scrolling forever.
          </p>
          <Figure
            src={stylesArt}
            alt="A purple phone showing the word Fonts in gold cursive, white bold, pink bubble and silver gothic styles, with chat, camera, gamepad, video and heart icons around it"
            caption={
              <>
                Browse every style on the <Link href="/fonts">font styles</Link> page
              </>
            }
          />
          <h3>Categories</h3>
          <p>Tap a category above the results to show only that kind of style:</p>
          <div className={table}>
            <table className="w-full text-[0.9rem] sm:text-[0.95rem]">
              <thead className="border-b border-line bg-paper">
                <tr>
                  <th className={th}>Category</th>
                  <th className={th}>Example</th>
                  <th className={th}>Good for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {CATEGORIES.map((c) => (
                  <tr key={c.name}>
                    <td className={`${td} font-semibold text-ink`}>{c.name}</td>
                    <td className={`${td} text-ink`}>
                      <span className="glyph text-lg">{c.sample}</span>
                    </td>
                    <td className={`${td} text-body`}>{c.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            There are also <strong>Aesthetic</strong>, <strong>Lines</strong> (strikethrough and underline),{" "}
            <strong>Glitch</strong> and <strong>Decorated</strong> categories, plus <strong>Popular</strong> for the
            styles people use most.
          </p>
          <h3>Search, sort and layout</h3>
          <ul>
            <li>
              <strong>Search:</strong> type a style name like &ldquo;bubble&rdquo; or &ldquo;cursive&rdquo; in the search
              box above the results.
            </li>
            <li>
              <strong>Sort:</strong> tap More filters to sort by name or show the shortest results first. Short results
              help when an app has a tight character limit.
            </li>
            <li>
              <strong>Collections:</strong> also under More filters, pick a hand-picked set (Gaming, Social Media,
              Aesthetic or Creative) to see only the styles that suit that use.
            </li>
            <li>
              <strong>Layout:</strong> switch between grid view and list view above the results.
            </li>
          </ul>
          <p>
            Prefer to browse by style? Each one has its own page with tips, like{" "}
            <Link href="/fonts/cursive-fonts">cursive fonts</Link>, <Link href="/fonts/bold-text">bold text</Link>,{" "}
            <Link href="/fonts/small-text">small text</Link> and{" "}
            <Link href="/fonts/old-english-font">Old English</Link>. See them all on the{" "}
            <Link href="/fonts">font styles</Link> page.
          </p>

          <h2 id="save-favourites">Save your favourites</h2>
          <ul>
            <li>
              <strong>Saved styles:</strong> tap the heart on any style to save it. Open the <strong>Saved</strong>{" "}
              category to see only your favourites next time.
            </li>
            <li>
              <strong>Recent copies:</strong> the styles you copied last are listed on the home page, so you can use
              them again in one tap.
            </li>
            <li>
              <strong>Font of the Day:</strong> a new style is picked every day. It&apos;s an easy way to discover
              something you haven&apos;t tried.
            </li>
          </ul>
          <p>Saved styles and recent copies are kept in your browser on this device only.</p>

          <h2 id="preview">Preview before you paste</h2>
          <p>
            Not sure how a style will look on your profile? The <strong>platform preview</strong> on the home page shows
            your text in a profile or caption layout, using whatever you typed in the generator. It&apos;s a quick way to
            check that a name or bio line still reads well before you change it in the app.
          </p>

          <h2 id="more-tools">More tools to make your text look different</h2>
          <Figure
            src={toolsArt}
            alt="Three floating cards: Aa framed by golden wings and a crown, a profile bio card with stars, hearts and a crown, and three Aa lines framed by stars, hearts and flowers"
            caption={
              <>
                Add frames with the <Link href="/text-decorator">text decorator</Link> and bios with the{" "}
                <Link href="/#bio-generator">bio generator</Link>
              </>
            }
          />
          <h3>Text decorator</h3>
          <p>
            The <Link href="/text-decorator">text decorator</Link> wraps your text in frames and symbols. Pick from four
            groups: <strong>Borders</strong> that wrap both sides, <strong>Symbols</strong> like a heart or star on each
            side, <strong>Separators</strong> that work as headings and dividers, and clean <strong>Brackets</strong>.
          </p>
          <h3>Bio generator</h3>
          <p>
            Add your name, a few words about you and a call to action, pick a vibe (aesthetic, cute, gaming or minimal)
            and the <Link href="/#bio-generator">bio generator</Link> writes ready-made bios for you. Choose Instagram,
            TikTok or Discord and each bio shows its length against that app&apos;s limit.
          </p>
          <h3>Symbol text generator</h3>
          <p>
            The <Link href="/#text-generator">symbol text generator</Link> mixes letter styles with a theme of symbols:
            stars, hearts, flowers, sparkles, gaming, music or arrows. Press Generate new mix to try different
            combinations.
          </p>
          <h3>Names and symbols</h3>
          <p>
            Need ideas, not just styles? Browse ready-made names for{" "}
            <Link href="/names/boys">boys</Link>, <Link href="/names/girls">girls</Link> and{" "}
            <Link href="/names/couple">couples</Link>, or copy single symbols like{" "}
            <Link href="/symbols/hearts">hearts</Link>, <Link href="/symbols/crowns">crowns</Link> and{" "}
            <Link href="/symbols/kaomoji">kaomoji</Link>. There is even an{" "}
            <Link href="/symbols/invisible-character">invisible character</Link> for blank names.
          </p>

          <h2 id="anywhere">Use it anywhere</h2>
          <Figure
            src={appsArt}
            alt="A golden cursive Aa under a crown in the centre, linked by glowing lines to chat, camera, video, gamepad, music and briefcase icons"
            caption={
              <>
                Styled text for <Link href="/social-media">every app</Link> and{" "}
                <Link href="/gaming-names">every game</Link>
              </>
            }
          />
          <p>
            Styled text works almost anywhere you can type: bios, names, captions, comments, chats and game profiles.
            Each app has its own rules, so we wrote a guide for the popular ones:
          </p>
          <div className={table}>
            <table className="w-full text-[0.9rem] sm:text-[0.95rem]">
              <thead className="border-b border-line bg-paper">
                <tr>
                  <th className={th}>App</th>
                  <th className={th}>Guide</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {PLACES.map((p) => (
                  <tr key={p.app}>
                    <td className={`${td} font-semibold text-ink`}>{p.app}</td>
                    <td className={td}>
                      <Link href={p.href} className="font-semibold text-accent-strong underline underline-offset-2">
                        {p.label}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>For deeper how-tos, our blog has full guides on:</p>
          <ul>
            <li>
              <Link href="/blog/aesthetic-fonts-for-names-bios-captions">Aesthetic fonts for names, bios and captions</Link>
            </li>
            <li>
              <Link href="/blog/how-to-format-text-in-whatsapp">Bold, italic and strikethrough in WhatsApp</Link>
            </li>
            <li>
              <Link href="/blog/fancy-text-for-youtube">Fancy text for YouTube channel names, titles and comments</Link>
            </li>
            <li>
              <Link href="/blog/cool-fonts-for-gaming-names">Cool fonts for gaming names in PUBG, Free Fire and Fortnite</Link>
            </li>
          </ul>

          <h2 id="tips">Tips for the best results</h2>
          <Callout icon={AlertTriangle} title="Keep these in mind">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Less is more:</strong> one style and a symbol or two look better than mixing five.
              </li>
              <li>
                <strong>Search:</strong> people search with normal letters, so keep usernames, hashtags and keywords
                plain.
              </li>
              <li>
                <strong>Boxes:</strong> if you see empty boxes, that device has no font for those characters. Try bold or
                small caps, which work almost everywhere.
              </li>
              <li>
                <strong>Character limits:</strong> some styled letters count as two characters, so leave a little room.
              </li>
              <li>
                <strong>Screen readers:</strong> styled letters can be read out strangely. Keep important details, like
                contact info, in plain text.
              </li>
            </ul>
          </Callout>

          <h2 id="summary">Quick recap</h2>
          <ul>
            <li>Type, tap to copy, paste. No app, no sign-up, and your text stays on your device.</li>
            <li>Use categories, search, sort and collections to find a style fast.</li>
            <li>Heart your favourites and reuse your recent copies.</li>
            <li>Add frames, symbols and full bios with the decorator, symbol and bio generators.</li>
            <li>Check the app guides for what works where, and keep important words plain.</li>
          </ul>
        </article>

        <aside className="mt-10 max-w-3xl rounded-[1.5rem] bg-navy p-6 text-white sm:p-8">
          <p className="flex items-center gap-2 text-xl font-extrabold">
            <WandSparkles className="size-5 text-[#c4abff]" aria-hidden="true" />
            Change your text now
          </p>
          <p className="mt-2 text-white/80">Type once and see your words in more than 50 styles, ready to copy.</p>
          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-bold text-white transition-colors hover:bg-[#7a45f0]"
          >
            Open the font generator
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </aside>

        <nav aria-labelledby="keep-reading" className="mt-10 max-w-3xl">
          <h2 id="keep-reading" className="text-lg font-bold text-ink">
            Keep exploring
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {[
              { href: "/", label: "Font generator" },
              { href: "/text-decorator", label: "Text decorator" },
              { href: "/fonts", label: "All font styles" },
              { href: "/faq", label: "Fancy text FAQ" },
              { href: "/blog/how-fancy-font-generators-work", label: "How fancy font generators work" },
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
