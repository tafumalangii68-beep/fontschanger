import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import TextTool from "@/components/TextTool";
import { Prose } from "@/components/landing/LandingView";
import { TEXT_TOOLS, TEXT_TOOLS_BASE, getTextTool } from "@/data/text-tools";
import { buildMetadata, faqJsonLd, webPageJsonLd } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return TEXT_TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const page = getTextTool((await params).slug);
  if (!page) return {};
  return buildMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `${TEXT_TOOLS_BASE}/${page.slug}`,
    absoluteTitle: true,
  });
}

const card =
  "group flex h-full items-center justify-between gap-3 rounded-xl border border-line bg-surface p-4 font-semibold text-ink shadow-sm transition-colors hover:border-accent";

export default async function TextToolPage({ params }: { params: Promise<Params> }) {
  const page = getTextTool((await params).slug);
  if (!page) notFound();
  const path = `${TEXT_TOOLS_BASE}/${page.slug}`;
  const related = page.related.map(getTextTool).filter((p) => p !== undefined);

  return (
    <>
      <JsonLd data={[webPageJsonLd(page.metaTitle, page.metaDescription, path), faqJsonLd(page.faqs)]} />
      <PageHero
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Text Tools", path: TEXT_TOOLS_BASE },
          { name: page.name, path },
        ]}
        title={page.h1}
        intro={page.intro}
      />
      <Container className="pt-6">
        <TextTool kind={page.kind} />
        <p className="mt-3 text-sm text-muted">Your text stays in your browser. Nothing you type is sent or saved.</p>

        <div className="mt-12">
          <Prose sections={page.sections} />
        </div>

        <section aria-labelledby="faq" className="mt-12 max-w-3xl">
          <h2 id="faq" className="mb-4 text-2xl font-extrabold tracking-tight text-ink sm:text-[1.75rem]">
            {page.name}: common questions
          </h2>
          <FaqList faqs={page.faqs} />
        </section>

        <section aria-labelledby="more" className="mt-12">
          <h2 id="more" className="text-2xl font-extrabold tracking-tight text-ink sm:text-[1.75rem]">
            More text tools
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`${TEXT_TOOLS_BASE}/${r.slug}`} className={card}>
                  {r.name}
                  <ArrowRight className="size-4 text-muted group-hover:text-accent" aria-hidden="true" />
                </Link>
              </li>
            ))}
            {page.guide && (
              <li>
                <Link href={page.guide.href} className={card}>
                  {page.guide.label}
                  <ArrowRight className="size-4 text-muted group-hover:text-accent" aria-hidden="true" />
                </Link>
              </li>
            )}
            <li>
              <Link href={TEXT_TOOLS_BASE} className={card}>
                All text tools
                <ArrowRight className="size-4 text-muted group-hover:text-accent" aria-hidden="true" />
              </Link>
            </li>
            <li>
              <Link href="/" className={card}>
                Fancy font generator
                <ArrowRight className="size-4 text-muted group-hover:text-accent" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </section>
      </Container>
    </>
  );
}
