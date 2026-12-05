"use client";

import { useId, useMemo, useState } from "react";
import { Check, Copy, Eraser, Shuffle } from "lucide-react";
import { FONT_STYLES, upsideDown, type FontStyle } from "@/lib/fonts";
import { useCopy } from "@/lib/use-copy";
import type { TextToolKind } from "@/data/text-tools";

const MAX_INPUT = 100_000;
const MAX_REPEAT = 1000;
const MAX_OUTPUT = 100_000;

const box =
  "block w-full resize-y rounded-2xl border-2 border-line bg-paper px-4 py-3.5 text-base text-ink placeholder:text-muted/80 focus:border-accent focus:bg-surface focus:outline-none sm:text-lg";
const chip = (on: boolean) =>
  `rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
    on ? "border-accent bg-accent text-white" : "border-line bg-surface text-ink hover:border-accent hover:bg-accent-soft"
  }`;

/* ---------- text helpers (all pure, all in the browser) ---------- */

/** Splits into what people see as single characters (emoji stay whole where the browser supports it). */
function graphemes(text: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const seg = new Intl.Segmenter(undefined, { granularity: "grapheme" });
    return Array.from(seg.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

const WORD_RE = /[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu;
const words = (text: string) => text.match(WORD_RE) ?? [];

type CaseId = "upper" | "lower" | "title" | "sentence" | "alternating" | "inverse";
const CASES: { id: CaseId; label: string }[] = [
  { id: "upper", label: "UPPERCASE" },
  { id: "lower", label: "lowercase" },
  { id: "title", label: "Title Case" },
  { id: "sentence", label: "Sentence case" },
  { id: "alternating", label: "aLtErNaTiNg" },
  { id: "inverse", label: "iNVERSE cASE" },
];
function convertCase(text: string, id: CaseId): string {
  switch (id) {
    case "upper":
      return text.toUpperCase();
    case "lower":
      return text.toLowerCase();
    case "title":
      return text.toLowerCase().replace(/(^|[^\p{L}\p{N}'’])(\p{L})/gu, (_, pre: string, ch: string) => pre + ch.toUpperCase());
    case "sentence":
      return text.toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{L})/gu, (_, pre: string, ch: string) => pre + ch.toUpperCase());
    case "alternating": {
      let i = 0;
      return Array.from(text, (c) => (/\p{L}/u.test(c) ? (i++ % 2 ? c.toUpperCase() : c.toLowerCase()) : c)).join("");
    }
    case "inverse":
      return Array.from(text, (c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join("");
  }
}

type ReverseId = "text" | "words" | "each" | "flip";
const REVERSES: { id: ReverseId; label: string }[] = [
  { id: "text", label: "Reverse text" },
  { id: "words", label: "Reverse words" },
  { id: "each", label: "Reverse each word" },
  { id: "flip", label: "Upside down" },
];
function reverse(text: string, id: ReverseId): string {
  switch (id) {
    case "text":
      return graphemes(text).reverse().join("");
    case "words":
      return text
        .split("\n")
        .map((line) => line.split(/(\s+)/).reverse().join(""))
        .join("\n");
    case "each":
      return text.replace(/\S+/g, (w) => graphemes(w).reverse().join(""));
    case "flip":
      return upsideDown(text);
  }
}

type SpaceId = "extra" | "all" | "breaks" | "empty";
const SPACES: { id: SpaceId; label: string }[] = [
  { id: "extra", label: "Remove extra spaces" },
  { id: "all", label: "Remove all spaces" },
  { id: "breaks", label: "Remove line breaks" },
  { id: "empty", label: "Remove empty lines" },
];
function cleanSpaces(text: string, id: SpaceId): string {
  const t = text.replace(/\r\n?/g, "\n");
  switch (id) {
    case "extra":
      return t
        .split("\n")
        .map((l) => l.replace(/[ \t ]+/g, " ").trim())
        .join("\n");
    case "all":
      return t.replace(/[ \t ]+/g, "");
    case "breaks":
      return t
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .join(" ")
        .replace(/[ \t ]+/g, " ");
    case "empty":
      return t
        .split("\n")
        .filter((l) => l.trim() !== "")
        .join("\n");
  }
}

const SEPARATORS: { id: string; label: string; value: string }[] = [
  { id: "line", label: "New line", value: "\n" },
  { id: "space", label: "Space", value: " " },
  { id: "none", label: "No space", value: "" },
  { id: "comma", label: "Comma", value: ", " },
];

const STOP_WORDS = new Set(
  "a an and are as at be but by for from has have he her his i if in is it its me my not of on or our she so that the their them they this to was we were what when which who will with you your".split(" "),
);

/** Styles that make sense letter by letter (no frames, flips or line marks). */
const LETTER_STYLES = FONT_STYLES.filter(
  (s) => !s.categories.some((c) => c === "decorated" || c === "flip" || c === "lines" || c === "glitch"),
);
const pick = <T,>(list: T[], n: number) => [...list].sort(() => Math.random() - 0.5).slice(0, n);

/* ---------- small UI pieces ---------- */

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-4 text-center shadow-sm">
      <p className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{value}</p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted">{label}</p>
    </div>
  );
}

function Output({ value, onCopy, copied, label = "Result" }: { value: string; onCopy: () => void; copied: boolean; label?: string }) {
  const id = useId();
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-base font-bold text-ink">
          {label}
        </label>
        <button
          type="button"
          onClick={onCopy}
          disabled={!value}
          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#7a45f0] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <textarea id={id} readOnly value={value} rows={6} className={`${box} min-h-36`} placeholder="Your result appears here" />
    </div>
  );
}

/* ---------- the tool ---------- */

export default function TextTool({ kind }: { kind: TextToolKind }) {
  const inputId = useId();
  const [text, setText] = useState("");
  const [caseId, setCaseId] = useState<CaseId>("upper");
  const [reverseId, setReverseId] = useState<ReverseId>("text");
  const [spaceId, setSpaceId] = useState<SpaceId>("extra");
  const [times, setTimes] = useState(5);
  const [sep, setSep] = useState("line");
  const [seed, setSeed] = useState(0);
  const { copiedId, status, copy } = useCopy();

  const counts = useMemo(() => {
    if (kind !== "characters" && kind !== "words") return null;
    const w = words(text);
    const sentences = text.split(/[.!?]+(?=\s|$)/).filter((s) => /[\p{L}\p{N}]/u.test(s)).length;
    const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim()).length;
    const freq = new Map<string, number>();
    for (const word of w) {
      const k = word.toLowerCase();
      if (k.length > 2 && !STOP_WORDS.has(k)) freq.set(k, (freq.get(k) ?? 0) + 1);
    }
    return {
      chars: graphemes(text).length,
      noSpaces: graphemes(text.replace(/\s/g, "")).length,
      words: w.length,
      unique: new Set(w.map((x) => x.toLowerCase())).size,
      sentences,
      paragraphs,
      lines: text ? text.split("\n").length : 0,
      reading: Math.ceil(w.length / 225),
      speaking: Math.ceil(w.length / 140),
      top: [...freq].sort((a, b) => b[1] - a[1]).slice(0, 8),
    };
  }, [kind, text]);

  const output = useMemo(() => {
    switch (kind) {
      case "case":
        return convertCase(text, caseId);
      case "reverse":
        return reverse(text, reverseId);
      case "spaces":
        return cleanSpaces(text, spaceId);
      case "repeat": {
        if (!text) return "";
        const n = Math.max(1, Math.min(MAX_REPEAT, Math.floor(times) || 1));
        const value = SEPARATORS.find((s) => s.id === sep)?.value ?? "\n";
        const out = Array.from({ length: n }, () => text).join(value);
        return out.length > MAX_OUTPUT ? out.slice(0, MAX_OUTPUT) : out;
      }
      default:
        return "";
    }
  }, [kind, text, caseId, reverseId, spaceId, times, sep]);

  // Random styles change only when the user presses Shuffle (seed), not on every keystroke.
  // The first render (seed 0) uses a fixed spread of styles so the server and browser match.
  const randomStyles = useMemo<FontStyle[]>(() => {
    if (kind !== "random") return [];
    if (seed === 0) return Array.from({ length: 6 }, (_, i) => FONT_STYLES[(i * 9) % FONT_STYLES.length]);
    return pick(FONT_STYLES, 6);
  }, [kind, seed]);
  const letterPicks = useMemo(() => {
    if (kind !== "random") return [];
    return Array.from({ length: 400 }, (_, i) =>
      LETTER_STYLES[seed === 0 ? (i * 7) % LETTER_STYLES.length : Math.floor(Math.random() * LETTER_STYLES.length)],
    );
  }, [kind, seed]);
  const sample = text || "Fonts Changer";
  const mixed = useMemo(() => {
    if (kind !== "random") return "";
    let i = 0;
    return graphemes(sample)
      .map((c) => (/\s/.test(c) ? c : letterPicks[i++ % letterPicks.length].transform(c)))
      .join("");
  }, [kind, sample, letterPicks]);

  const options = (list: { id: string; label: string }[], value: string, set: (v: never) => void, label: string) => (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {list.map((o) => (
        <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => set(o.id as never)} className={chip(value === o.id)}>
          {o.label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="rounded-[1.75rem] border border-line bg-surface p-4 shadow-[var(--shadow-card)] sm:p-6">
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={inputId} className="text-base font-bold text-ink sm:text-lg">
          {kind === "repeat" ? "Text to repeat" : "Your text"}
        </label>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted" aria-hidden="true">
            {text.length.toLocaleString()}/{MAX_INPUT.toLocaleString()}
          </span>
          {text && (
            <button
              type="button"
              onClick={() => setText("")}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold text-muted hover:bg-accent-soft hover:text-ink"
            >
              <Eraser className="size-4" aria-hidden="true" />
              Clear
            </button>
          )}
        </div>
      </div>
      <textarea
        id={inputId}
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, MAX_INPUT))}
        rows={kind === "repeat" || kind === "random" ? 3 : 7}
        placeholder={kind === "random" ? "Type a name or word…" : "Type or paste your text here…"}
        className={`${box} min-h-28`}
      />

      <div className="mt-5 space-y-5">
        {kind === "case" && (
          <>
            {options(CASES, caseId, setCaseId, "Choose a case")}
            <Output value={output} copied={copiedId === "out"} onCopy={() => copy("out", "Converted text", output)} />
          </>
        )}

        {kind === "reverse" && (
          <>
            {options(REVERSES, reverseId, setReverseId, "Choose how to reverse")}
            <Output value={output} copied={copiedId === "out"} onCopy={() => copy("out", "Reversed text", output)} />
          </>
        )}

        {kind === "spaces" && (
          <>
            {options(SPACES, spaceId, setSpaceId, "Choose what to remove")}
            <Output value={output} copied={copiedId === "out"} onCopy={() => copy("out", "Cleaned text", output)} />
          </>
        )}

        {kind === "repeat" && (
          <>
            <div className="flex flex-wrap items-end gap-4">
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold text-ink">Repeat (1 to {MAX_REPEAT})</span>
                <input
                  type="number"
                  min={1}
                  max={MAX_REPEAT}
                  value={times}
                  onChange={(e) => setTimes(Math.max(1, Math.min(MAX_REPEAT, Number(e.target.value) || 1)))}
                  className="w-32 rounded-xl border border-line bg-paper px-3.5 py-2.5 text-ink focus:border-accent focus:outline-none"
                />
              </label>
              <div>
                <span className="mb-1.5 block text-sm font-semibold text-ink">Separate with</span>
                {options(SEPARATORS, sep, setSep, "Separator")}
              </div>
            </div>
            <Output value={output} copied={copiedId === "out"} onCopy={() => copy("out", "Repeated text", output)} />
          </>
        )}

        {(kind === "characters" || kind === "words") && counts && (
          <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" aria-live="polite">
              {kind === "characters" ? (
                <>
                  <Stat label="Characters" value={counts.chars.toLocaleString()} />
                  <Stat label="Without spaces" value={counts.noSpaces.toLocaleString()} />
                  <Stat label="Words" value={counts.words.toLocaleString()} />
                  <Stat label="Lines" value={counts.lines.toLocaleString()} />
                </>
              ) : (
                <>
                  <Stat label="Words" value={counts.words.toLocaleString()} />
                  <Stat label="Unique words" value={counts.unique.toLocaleString()} />
                  <Stat label="Sentences" value={counts.sentences.toLocaleString()} />
                  <Stat label="Paragraphs" value={counts.paragraphs.toLocaleString()} />
                  <Stat label="Characters" value={counts.chars.toLocaleString()} />
                  <Stat label="Reading time" value={`${counts.reading} min`} />
                  <Stat label="Speaking time" value={`${counts.speaking} min`} />
                </>
              )}
            </div>
            {kind === "characters" && (
              <ul className="grid gap-2 sm:grid-cols-2">
                {[
                  { name: "X (Twitter) post", limit: 280 },
                  { name: "Instagram bio", limit: 150 },
                  { name: "TikTok bio", limit: 80 },
                  { name: "Meta description", limit: 160 },
                ].map((l) => {
                  const left = l.limit - counts.chars;
                  return (
                    <li key={l.name} className="rounded-xl border border-line bg-paper px-4 py-3">
                      <div className="flex items-center justify-between text-sm font-semibold text-ink">
                        <span>{l.name}</span>
                        <span className={left < 0 ? "text-rose-600 dark:text-rose-400" : "text-muted"}>
                          {left < 0 ? `${-left} over` : `${left} left`} · {l.limit}
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                        <div
                          className={`h-full rounded-full ${left < 0 ? "bg-rose-500" : "bg-accent"}`}
                          style={{ width: `${Math.min(100, (counts.chars / l.limit) * 100)}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
            {kind === "words" && counts.top.length > 0 && (
              <div>
                <p className="mb-2 text-sm font-bold text-ink">Most used words</p>
                <ul className="flex flex-wrap gap-2">
                  {counts.top.map(([w, n]) => (
                    <li key={w} className="rounded-full border border-line bg-paper px-3 py-1.5 text-sm text-ink">
                      {w} <span className="font-bold text-accent dark:text-accent-strong">{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}

        {kind === "random" && (
          <>
            <button
              type="button"
              onClick={() => setSeed((s) => s + 1)}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 font-bold text-white transition-colors hover:bg-[#7a45f0]"
            >
              <Shuffle className="size-4" aria-hidden="true" />
              Shuffle
            </button>
            <div>
              <p className="mb-2 text-sm font-bold text-ink">Mixed letters</p>
              <RandomRow id="mixed" name="Mixed letters" value={mixed} copied={copiedId === "mixed"} onCopy={copy} />
            </div>
            <div>
              <p className="mb-2 text-sm font-bold text-ink">Random styles</p>
              <ul className="space-y-2">
                {randomStyles.map((s) => (
                  <li key={s.id}>
                    <RandomRow id={s.id} name={s.name} value={s.transform(sample)} copied={copiedId === s.id} onCopy={copy} />
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {status}
      </p>
    </div>
  );
}

function RandomRow({
  id,
  name,
  value,
  copied,
  onCopy,
}: {
  id: string;
  name: string;
  value: string;
  copied: boolean;
  onCopy: (id: string, label: string, value: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onCopy(id, name, value)}
      className="flex w-full items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3 text-left transition-colors hover:border-accent"
      aria-label={`Copy ${name}`}
    >
      <span className="min-w-0 flex-1">
        <span className="glyph block truncate text-lg text-ink">{value}</span>
        <span className="text-xs text-muted">{name}</span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent-soft px-3 py-1.5 text-sm font-bold text-accent dark:text-accent-strong">
        {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        {copied ? "Copied!" : "Copy"}
      </span>
    </button>
  );
}
