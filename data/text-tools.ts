import type { ContentSection, Faq } from "@/types/content";

/** Which interactive tool a page shows. */
export type TextToolKind = "case" | "repeat" | "reverse" | "spaces" | "characters" | "words" | "random";

export type TextToolPage = {
  slug: string;
  kind: TextToolKind;
  /** Short name used in menus, cards and breadcrumbs. */
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: ContentSection[];
  faqs: Faq[];
  /** Slugs of other text tools. */
  related: string[];
  /** Optional blog guide shown with the related tools. */
  guide?: { label: string; href: string };
};

export const TEXT_TOOLS_BASE = "/text-tools";

/**
 * Plain-text utilities. Everything runs in the browser; nothing typed is sent anywhere.
 * Each page targets one search intent, e.g. "case converter" or "word counter".
 */
export const TEXT_TOOLS: TextToolPage[] = [
  {
    slug: "case-converter",
    kind: "case",
    name: "Case Converter",
    metaTitle: "Case Converter: UPPERCASE, lowercase, Title Case and More",
    metaDescription:
      "Change text to UPPERCASE, lowercase, Title Case, Sentence case or aLtErNaTiNg case in one click. Free online case converter, nothing to install.",
    h1: "Case Converter",
    intro: "Paste your text, pick a case, and copy the result. Fix text typed with Caps Lock on, or format titles in seconds.",
    sections: [
      {
        heading: "The cases you can use",
        paragraphs: [],
        list: [
          "UPPERCASE: every letter capital. Good for short labels and warnings.",
          "lowercase: every letter small. Handy for fixing text typed with Caps Lock on.",
          "Title Case: the first letter of each word capital. Used for headings and titles.",
          "Sentence case: only the first letter of each sentence capital, like normal writing.",
          "aLtErNaTiNg case: letters switch between small and capital, often used as a joke.",
          "iNVERSE cASE: swaps every small letter to capital and every capital to small.",
        ],
      },
      {
        heading: "A note on Title Case",
        paragraphs: [
          "This tool capitalises every word. Some style guides keep short words like “and”, “of” and “the” in lowercase inside a title, so check your title afterwards if you follow one of those guides.",
        ],
      },
    ],
    faqs: [
      { question: "Does the case converter change fancy fonts?", answer: "It changes normal letters only. Styled Unicode letters, such as bold or cursive text, have no separate capital version here, so they stay as they are." },
      { question: "Is my text saved?", answer: "No. The conversion happens in your browser, and the text is gone when you leave or reload the page." },
    ],
    related: ["word-counter", "space-remover", "text-reverser", "text-repeater"],
  },
  {
    slug: "text-repeater",
    kind: "repeat",
    name: "Text Repeater",
    metaTitle: "Text Repeater: Repeat Text or Emoji Many Times",
    metaDescription:
      "Repeat any word, sentence or emoji up to 1,000 times. Choose a new line, space or no separator, then copy the result. Free online text repeater.",
    h1: "Text Repeater",
    intro: "Type a word, line or emoji, choose how many times to repeat it and how to separate the copies, then copy the result.",
    sections: [
      {
        heading: "What people use a text repeater for",
        paragraphs: [],
        list: [
          "Filling a test form or layout with sample text.",
          "Making a row of emoji or symbols, like ✨✨✨✨✨.",
          "Creating lists or numbered placeholders quickly.",
          "Fun messages to friends, like a long “hahaha”.",
        ],
      },
      {
        heading: "Use it kindly",
        paragraphs: [
          "Sending the same message hundreds of times can annoy people and may break app rules on spam. Many chat apps also limit how long a single message can be, so very long results may not send.",
        ],
      },
    ],
    faqs: [
      { question: "What is the maximum number of repeats?", answer: "Up to 1,000 times, and the result is capped at 100,000 characters so your browser stays fast." },
      { question: "Can I repeat emoji or fancy text?", answer: "Yes. Paste any text, including emoji and styled letters from our font generator." },
    ],
    related: ["character-counter", "text-reverser", "random-text-generator"],
  },
  {
    slug: "text-reverser",
    kind: "reverse",
    name: "Text Reverser",
    metaTitle: "Text Reverser: Reverse Text, Words or Flip It Upside Down",
    metaDescription:
      "Reverse text backwards, reverse the order of words, reverse each word or flip text upside down. Copy the result in one tap. Free online text reverser.",
    h1: "Text Reverser",
    intro: "Write text backwards, reverse the word order, or flip it upside down. Choose a mode and copy the result.",
    sections: [
      {
        heading: "Four ways to reverse text",
        paragraphs: [],
        list: [
          "Reverse text: every letter in reverse order. “hello” becomes “olleh”.",
          "Reverse words: the word order flips, but each word stays readable.",
          "Reverse each word: words stay in place, but each word is spelled backwards.",
          "Upside down: letters are swapped for upside-down look-alikes and the order is reversed, so it reads correctly when the phone is turned over.",
        ],
      },
      {
        heading: "Emoji and special characters",
        paragraphs: [
          "Emoji are kept whole when text is reversed, so a 👍 stays a 👍. Some emoji made from several parts, like family or flag emoji, may split apart.",
        ],
      },
    ],
    faqs: [
      { question: "What is the difference from the upside down text page?", answer: "The upside down text page shows many styles in the full font generator. This tool focuses on reversing, with upside down as one of four modes." },
      { question: "Can I reverse a whole paragraph?", answer: "Yes. Paste as much text as you like; line breaks are kept in the Reverse words and Reverse each word modes." },
    ],
    related: ["case-converter", "text-repeater", "random-text-generator"],
  },
  {
    slug: "space-remover",
    kind: "spaces",
    name: "Space Remover",
    metaTitle: "Space Remover: Remove Extra Spaces and Line Breaks",
    metaDescription:
      "Remove extra spaces, all spaces, line breaks or empty lines from text in one click. Clean up copied text and copy the result. Free online space remover.",
    h1: "Space Remover",
    intro: "Clean up text copied from PDFs, emails or websites. Remove double spaces, all spaces, line breaks or empty lines.",
    sections: [
      {
        heading: "What each option does",
        paragraphs: [],
        list: [
          "Remove extra spaces: turns double and triple spaces into one, and trims spaces at the start and end of each line.",
          "Remove all spaces: deletes every space, useful for codes and numbers.",
          "Remove line breaks: joins all lines into one paragraph with single spaces.",
          "Remove empty lines: keeps your lines but deletes the blank ones between them.",
        ],
      },
      {
        heading: "Why copied text has extra spaces",
        paragraphs: [
          "PDFs and web pages often store text in pieces. When you copy it, those pieces can come with extra spaces or a line break at the end of every line. This tool puts the text back together.",
        ],
      },
    ],
    faqs: [
      { question: "Does it remove tabs too?", answer: "Yes. Tabs count as spaces in Remove extra spaces and Remove all spaces." },
      { question: "Will it remove invisible characters?", answer: "It removes normal spaces, tabs and the no-break space. Special blank characters such as the Hangul filler are kept, because people use them on purpose." },
    ],
    related: ["character-counter", "case-converter", "word-counter"],
  },
  {
    slug: "character-counter",
    kind: "characters",
    name: "Character Counter",
    metaTitle: "Character Counter: Count Characters for Bios and Posts",
    metaDescription:
      "Count characters with and without spaces as you type, and check your text against Instagram, TikTok, X and meta description limits. Free character counter.",
    h1: "Character Counter",
    intro: "Type or paste your text to count characters live, with and without spaces, and see how it fits common app limits.",
    sections: [
      {
        heading: "How characters are counted",
        paragraphs: [
          "Every letter, number, space, punctuation mark and line break counts as a character. An emoji or a styled letter (like 𝐁) is counted as one character here, the way you see it.",
          "Some apps count differently. Instagram and X can count one emoji or styled letter as two characters, so leave a little room when you are close to a limit.",
        ],
      },
      {
        heading: "Common limits",
        paragraphs: [],
        list: [
          "X (Twitter) post: 280 characters.",
          "Instagram bio: 150 characters.",
          "TikTok bio: 80 characters.",
          "Meta description for a web page: about 155 to 160 characters before search results cut it off.",
        ],
      },
    ],
    faqs: [
      { question: "Does it count spaces?", answer: "It shows both: the total with spaces, and a second count without spaces or line breaks." },
      { question: "Why does an app say my text is longer than this counter?", answer: "Some apps count emoji and styled letters as two characters each. Our count shows characters as you see them." },
    ],
    related: ["word-counter", "space-remover", "case-converter"],
    guide: { label: "Why styled names use more characters", href: "/blog/why-styled-names-use-more-characters" },
  },
  {
    slug: "word-counter",
    kind: "words",
    name: "Word Counter",
    metaTitle: "Word Counter: Count Words, Sentences and Reading Time",
    metaDescription:
      "Count words, sentences and paragraphs as you type, see reading and speaking time, and find your most used words. Free online word counter.",
    h1: "Word Counter",
    intro: "Type or paste your text to count words live, along with sentences, paragraphs, reading time and your most used words.",
    sections: [
      {
        heading: "What counts as a word",
        paragraphs: [
          "A word is any group of letters or numbers separated by spaces or line breaks. Words joined by a hyphen, like “well-known”, count as one word. Emoji on their own are not counted as words.",
        ],
      },
      {
        heading: "Reading and speaking time",
        paragraphs: [
          "Reading time uses an average of 225 words per minute, and speaking time uses 140 words per minute. Real speed depends on the reader and the topic, so treat both as estimates.",
        ],
      },
      {
        heading: "Most used words",
        paragraphs: [
          "The list skips very common short words such as “the”, “and” and “is”, so you can spot the words you repeat most. It helps when you want to vary your writing or check the keywords in an article.",
        ],
      },
    ],
    faqs: [
      { question: "Is there a word limit?", answer: "No fixed limit. Very long texts (over a few hundred thousand words) may make your browser slower." },
      { question: "Does it work in other languages?", answer: "Yes for languages that put spaces between words. Languages written without spaces, such as Chinese or Japanese, are not counted accurately." },
    ],
    related: ["character-counter", "case-converter", "space-remover", "random-text-generator"],
  },
  {
    slug: "random-text-generator",
    kind: "random",
    name: "Random Text Generator",
    metaTitle: "Random Text Generator: Random Fancy Font Styles to Copy",
    metaDescription:
      "Turn your text into random fancy font styles, or mix a different style into every letter. Press shuffle for new results and copy the one you like.",
    h1: "Random Text Generator",
    intro: "Type your text and press Shuffle to see it in random fancy styles. Can't decide on a font? Let chance pick one for you.",
    sections: [
      {
        heading: "Two kinds of random",
        paragraphs: [],
        list: [
          "Random styles: your whole text in six styles picked at random from our font generator.",
          "Mixed letters: every letter in its own random style, for a wild, collage look.",
        ],
      },
      {
        heading: "When mixed letters work",
        paragraphs: [
          "Mixed letters are fun for a single word, a gaming tag or a playful caption. They are hard to read in long sentences, so keep them short and keep important words plain.",
        ],
      },
    ],
    faqs: [
      { question: "Where do the styles come from?", answer: "From the same set of styles as our main font generator. Each shuffle picks new ones at random." },
      { question: "Will random text work in my app?", answer: "Usually, yes. All styles are Unicode characters. A few rare styles may show as boxes on older phones; press Shuffle for another result if that happens." },
    ],
    related: ["text-repeater", "text-reverser", "case-converter"],
  },
];

export function getTextTool(slug: string): TextToolPage | undefined {
  return TEXT_TOOLS.find((t) => t.slug === slug);
}
