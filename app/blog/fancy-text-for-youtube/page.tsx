import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, CalendarDays, Clock, Lightbulb, MonitorPlay, UserRound } from "lucide-react";
import Container from "@/components/Container";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { formatPostDate, getPost } from "@/data/blog";
import { boldScript, doubleStruck, sansBold, smallCaps, vaporwave } from "@/lib/fonts";
import { blogPostingJsonLd, buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import commentsArt from "@/public/images/blog/youtube-comments.webp";
import descriptionArt from "@/public/images/blog/youtube-description.webp";
import placesArt from "@/public/images/blog/youtube-places.webp";
import viewerArt from "@/public/images/blog/youtube-viewer.webp";

const SLUG = "fancy-text-for-youtube";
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

/** A ready-made line people can copy, shown as a small card. */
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

const PLACES: { place: string; fancy: string; tip: string }[] = [
  { place: "Channel name", fancy: "Sometimes", tip: "Keep the main word plain so people can search for it" },
  { place: "@handle", fancy: "No", tip: "Plain letters, numbers, dots, dashes and underscores" },
  { place: "Channel description", fancy: "Yes", tip: "Style headings, keep the rest plain" },
  { place: "Video title", fancy: "Yes, lightly", tip: "Style one word at most" },
  { place: "Video description", fancy: "Yes", tip: "Plain timestamps, links and hashtags" },
  { place: "Comments", fancy: "Yes", tip: "Or use YouTube's own bold and italic" },
];

const COMMENT_FORMATS: { type: string; code: string; result: React.ReactNode }[] = [
  { type: "Bold", code: "*great video*", result: <strong>great video</strong> },
  { type: "Italic", code: "_so true_", result: <em>so true</em> },
  { type: "Strikethrough", code: "-first-", result: <s>first</s> },
];

export default function YouTubeFancyTextPost() {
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
          { name: "Fancy text for YouTube", path },
        ]}
        title={post.title}
        intro="A little styled text can make your channel look more polished and your comments easier to spot. Here is where fancy text works on YouTube, where it doesn't, and ideas you can copy."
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
            YouTube has no font menu. You can&apos;t pick a typeface for your channel name, title or description. But you
            have probably seen channels with names like <span className="glyph">{boldScript("Luna")} ✿</span> and
            descriptions with bold headings. They use fancy text: special characters that look like styled letters and
            work wherever you can paste text.
          </p>

          <Callout icon={Lightbulb} title="The short answer">
            Type your text in a <Link href="/social-media/youtube">YouTube font generator</Link>, copy the style you like and
            paste it into your channel description, a video description or a comment. In comments you can also use
            YouTube&apos;s own <strong>*bold*</strong>, <em>_italic_</em> and <s>-strikethrough-</s>. Keep your channel
            name, @handle, hashtags and timestamps in plain letters.
          </Callout>

          <h2 id="how-it-works">How fancy text works on YouTube</h2>
          <p>
            Fancy text is not a font. Each styled letter is a separate Unicode character, like 𝐁 (bold B) or 𝓑 (script
            B). YouTube shows them like any other character, so the style stays when you paste. Our guide on{" "}
            <Link href="/blog/how-fancy-font-generators-work">how fancy font generators work</Link> explains this
            simply.
          </p>
          <p>
            The catch is that YouTube treats 𝐁 and B as different characters. That matters for search, which is why
            some places on YouTube should stay plain.
          </p>

          <h2 id="where-it-works">Where you can use fancy text on YouTube</h2>
          <Figure
            src={placesArt}
            alt="Four glass cards with gold check marks on a desk: a channel profile photo, a video thumbnail, a description page and a comment bubble"
            caption={
              <>
                Style all four with the <Link href="/social-media/youtube">YouTube font generator</Link>
              </>
            }
          />
          <div className={table}>
            <table className="w-full text-[0.9rem] sm:text-[0.95rem]">
              <thead className="border-b border-line bg-paper">
                <tr>
                  <th className={th}>Place</th>
                  <th className={th}>Fancy text?</th>
                  <th className={th}>Tip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {PLACES.map((p) => (
                  <tr key={p.place}>
                    <td className={`${td} font-semibold text-ink`}>{p.place}</td>
                    <td className={`${td} text-ink`}>{p.fancy}</td>
                    <td className={`${td} text-body`}>{p.tip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 id="channel-names">Stylish channel names</h2>
          <p>
            Your channel name is shown on your videos, your channel page and in search. YouTube checks names more
            strictly than descriptions, so some styled characters may be rejected. And people search with normal
            letters, so a fully styled name is harder to find.
          </p>
          <p>The best approach is a plain name with a small styled or symbol touch:</p>
          <Example>Luna Draws ✿</Example>
          <Example>꧁ Tech With Ali ꧂</Example>
          <Example>Sara Cooks {smallCaps("· daily recipes")}</Example>
          <Example>★ Gaming Raja ★</Example>
          <p>
            Your <strong>@handle</strong> is different. It is your channel&apos;s web address, so it only takes plain
            characters like <code>@lunadraws</code> or <code>@tech.with.ali</code>. Need ideas for the name itself? Try
            the <Link href="/names/aesthetic-usernames">aesthetic username generator</Link> or{" "}
            <Link href="/names/royal">royal names</Link>.
          </p>

          <h2 id="descriptions">Channel and video descriptions</h2>
          <Figure
            src={descriptionArt}
            alt="A video description card with a sunset thumbnail, plain text lines, timestamp chips for 0:00, 1:23, 3:45 and 6:20, a link chip and a hashtag chip"
            caption={
              <>
                Make bold headings with the <Link href="/fonts/bold-text">bold text generator</Link>
              </>
            }
          />
          <p>
            Descriptions are the best place for fancy text. YouTube has no bold or headings in descriptions, so a styled
            line is a simple way to split a long description into clear parts:
          </p>
          <Example>
            {sansBold("ABOUT THIS CHANNEL")}
            <br />
            New baking videos every Friday. Easy recipes, no fancy tools.
          </Example>
          <Example>
            {sansBold("CHAPTERS")}
            <br />
            00:00 Intro
            <br />
            01:15 Ingredients
            <br />
            04:30 Baking
          </Example>
          <Example>
            ✦ {smallCaps("follow me")} ✦
            <br />
            Instagram: @lunadraws
          </Example>
          <p>Keep these parts in plain text, or they stop working:</p>
          <ul>
            <li>
              <strong>Timestamps:</strong> chapters only work with normal numbers like 00:00.
            </li>
            <li>
              <strong>Links:</strong> styled letters break web addresses.
            </li>
            <li>
              <strong>Hashtags:</strong> a styled hashtag is a different word, so it won&apos;t link to the normal tag.
            </li>
            <li>
              <strong>Keywords:</strong> the words people search for, like your topic or product name.
            </li>
          </ul>
          <p>
            Channel descriptions can be up to 1,000 characters and video descriptions up to 5,000. Some styled letters
            count as two characters, so leave a little room.
          </p>

          <h2 id="titles">Video titles</h2>
          <p>
            Titles accept fancy text, but use it lightly. Search matches plain words, and a title full of styled letters
            can look like spam. Style one short label, not the keywords:
          </p>
          <Example>Easy Chocolate Cake Recipe | {sansBold("NO OVEN")}</Example>
          <Example>My Desk Setup 2026 ✦ {smallCaps("minimal")}</Example>
          <Example>
            {doubleStruck("LIVE")} · Late Night Gaming
          </Example>
          <p>
            Titles can be up to 100 characters, and long titles are cut short in search results. Put the important words
            first, in plain text.
          </p>

          <h2 id="comments">Comments: built-in formatting and fancy text</h2>
          <Figure
            src={commentsArt}
            alt="Three white comment bubbles with profile photos on a purple background, with pink and gold hearts and a gold star"
            caption={
              <>
                Cross words out anywhere with the <Link href="/fonts/strikethrough-text">strikethrough text generator</Link>
              </>
            }
          />
          <p>
            YouTube comments have their own simple formatting, just like{" "}
            <Link href="/blog/how-to-format-text-in-whatsapp">WhatsApp formatting</Link>. Put symbols around a word:
          </p>
          <div className={table}>
            <table className="w-full text-[0.9rem] sm:text-[0.95rem]">
              <thead className="border-b border-line bg-paper">
                <tr>
                  <th className={th}>Style</th>
                  <th className={th}>Type this</th>
                  <th className={th}>You get</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {COMMENT_FORMATS.map((f) => (
                  <tr key={f.type}>
                    <td className={`${td} font-semibold text-ink`}>{f.type}</td>
                    <td className={`${td} text-ink`}>
                      <code>{f.code}</code>
                    </td>
                    <td className={`${td} text-ink`}>{f.result}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Built-in formatting is the cleanest choice for comments because it stays normal text underneath. Fancy text
            adds styles YouTube doesn&apos;t have, like cursive or wide letters:
          </p>
          <Example>{boldScript("This deserves more views")} ♡</Example>
          <Example>{vaporwave("legendary")} 🔥</Example>
          <p>
            Want strikethrough or bold that works outside YouTube too? Use the{" "}
            <Link href="/fonts/strikethrough-text">strikethrough text</Link> or{" "}
            <Link href="/fonts/bold-text">bold text</Link> generators.
          </p>

          <h2 id="how-to">How to add fancy text to YouTube, step by step</h2>
          <Figure
            src={viewerArt}
            alt="A smiling woman in a purple sweater sitting on a sofa and typing on her phone"
            caption={
              <>
                Copy styles on your phone with the <Link href="/social-media/youtube">YouTube font generator</Link>
              </>
            }
          />
          <ol>
            <li>
              Open the <Link href="/social-media/youtube">YouTube font generator</Link> and type your text.
            </li>
            <li>Tap the copy button on the style you like.</li>
            <li>
              In YouTube Studio, open <strong>Customization</strong> for your channel name and description, or open a
              video&apos;s <strong>Details</strong> for its title and description.
            </li>
            <li>Paste the text, check the preview, then publish.</li>
          </ol>
          <p>
            Want frames or symbols around a line? The <Link href="/text-decorator">text decorator</Link> adds them for
            you, and our <Link href="/symbols/stars-arrows">star and arrow symbols</Link> are great for description
            headings.
          </p>

          <h2 id="readability">Keep it readable</h2>
          <Callout icon={AlertTriangle} title="A few things to watch">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Search:</strong> styled words don&apos;t match normal searches. Keep your name and keywords plain.
              </li>
              <li>
                <strong>Screen readers:</strong> styled letters may be read out strangely or skipped.
              </li>
              <li>
                <strong>Boxes:</strong> on some phones and TVs a few styles show as empty boxes. Bold and small caps are
                the safest.
              </li>
              <li>
                <strong>Spam look:</strong> too many symbols in titles and comments can look like spam. One style per
                line is enough.
              </li>
            </ul>
          </Callout>

          <h2 id="summary">Quick recap</h2>
          <ul>
            <li>YouTube has no fonts, but fancy Unicode text works in most text boxes.</li>
            <li>Keep your channel name mostly plain and your @handle fully plain.</li>
            <li>Descriptions are the best place for styled headings.</li>
            <li>Keep timestamps, links, hashtags and keywords in plain text.</li>
            <li>
              In comments, use <strong>*bold*</strong>, <em>_italic_</em> and <s>-strikethrough-</s>, or fancy text for
              extra styles.
            </li>
          </ul>
        </article>

        <aside className="mt-10 max-w-3xl rounded-[1.5rem] bg-navy p-6 text-white sm:p-8">
          <p className="flex items-center gap-2 text-xl font-extrabold">
            <MonitorPlay className="size-5 text-[#c4abff]" aria-hidden="true" />
            Make your own YouTube text
          </p>
          <p className="mt-2 text-white/80">Type a name, heading or comment and copy it in dozens of styles.</p>
          <Link
            href="/social-media/youtube"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-bold text-white transition-colors hover:bg-[#7a45f0]"
          >
            Open YouTube fonts
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </aside>

        <nav aria-labelledby="keep-reading" className="mt-10 max-w-3xl">
          <h2 id="keep-reading" className="text-lg font-bold text-ink">
            Keep exploring
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {[
              { href: "/social-media/youtube", label: "YouTube font generator" },
              { href: "/fonts/bold-text", label: "Bold text generator" },
              { href: "/blog/fonts-changer-guide", label: "Fonts Changer guide" },
              { href: "/blog/how-to-format-text-in-whatsapp", label: "How to format text in WhatsApp" },
              { href: "/blog/aesthetic-fonts-for-names-bios-captions", label: "Aesthetic fonts for names and bios" },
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
