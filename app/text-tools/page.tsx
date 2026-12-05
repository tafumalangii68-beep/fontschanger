import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { Prose } from "@/components/landing/LandingView";
import { TEXT_TOOLS, TEXT_TOOLS_BASE } from "@/data/text-tools";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";

const TITLE = "Free Text Tools: Case Converter, Word Counter and More";
const DESCRIPTION =
  "Free online text tools: case converter, text repeater, text reverser, space remover, character counter, word counter and random text generator.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: TEXT_TOOLS_BASE, absoluteTitle: true });

export default function TextToolsHub() {
  return (
    <>
      <JsonLd data={webPageJsonLd(TITLE, DESCRIPTION, TEXT_TOOLS_BASE, "CollectionPage")} />
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Text Tools", path: TEXT_TOOLS_BASE },
        ]}
        title="Free Text Tools"
        intro="Simple tools to change, clean up and count your text. They all run in your browser, so nothing you type is sent anywhere."
      />
      <Container className="pt-6">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEXT_TOOLS.map((t) => (
            <li key={t.slug}>
              <Link
                href={`${TEXT_TOOLS_BASE}/${t.slug}`}
                className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-surface p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-[var(--shadow-card)]"
              >
                <span className="flex items-center justify-between text-lg font-bold text-ink">
                  {t.name}
                  <ArrowRight className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-muted">{t.metaDescription}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-12">
          <Prose
            sections={[
              {
                heading: "Looking for fancy fonts?",
                paragraphs: [
                  "These tools work with plain text. To turn your words into bold, cursive, gothic or other styled letters, use the Fonts Changer font generator on the home page, or add frames and symbols with the text decorator.",
                ],
              },
            ]}
          />
          <p className="mt-4 flex flex-wrap gap-3">
            <Link href="/" className="font-semibold text-accent-strong underline underline-offset-2">
              Open the font generator
            </Link>
            <Link href="/text-decorator" className="font-semibold text-accent-strong underline underline-offset-2">
              Open the text decorator
            </Link>
          </p>
        </div>
      </Container>
    </>
  );
}
