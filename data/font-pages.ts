import type { FontPage } from "@/types/content";

/**
 * Dedicated landing pages. Each page targets one search intent:
 *  - instagram-fonts   → "instagram fonts", "fonts for instagram bio"
 *  - cursive-fonts     → "cursive font generator", "cursive text"
 *  - bold-text         → "bold text generator", "bold font copy and paste"
 *  - aesthetic-fonts   → "aesthetic fonts", "vaporwave text"
 *  - small-text        → "small text generator", "tiny text", "small caps"
 *  - glitch-text       → "glitch text generator", "zalgo text"
 *  - upside-down-text  → "upside down text", "flip text"
 * The homepage targets "fonts changer" / "font changer" / "fancy text generator".
 */
export const fontPages: FontPage[] = [
  {
    slug: "instagram-fonts",
    name: "Instagram Fonts",
    metaTitle: "Instagram Fonts: IG Font Generator to Copy and Paste",
    metaDescription:
      "Free Instagram fonts generator: type once, see every IG font and copy one for your bio, name and captions. Cursive, bold, aesthetic and more. No sign-up.",
    h1: "Instagram Fonts for Your Bio, Name and Captions",
    intro:
      "Instagram does not let you pick a font for your bio or captions. You can still stand out by pasting text made from special Unicode characters. Type below, then copy a style.",
    category: "popular",
    sample: "your bio here",
    examples: [
      { label: "Display name", plain: "Maya Lens", styleId: "bold-cursive" },
      { label: "Bio heading", plain: "Travel and Coffee", styleId: "small-caps" },
      { label: "Caption hook", plain: "New post", styleId: "old-english-bold" },
    ],
    sections: [
      {
        heading: "Where fancy fonts work on Instagram",
        paragraphs: [
          "Most text fields on Instagram accept these characters, because to the app they are ordinary text, just like an emoji. In practice they display in these places:",
        ],
        list: [
          "Bio: the most common place. A styled first line works well as a short heading.",
          "Name field: the bold name shown above your bio. This is different from your @username.",
          "Captions and comments: good for one short hook line, not for whole paragraphs.",
          "Story text: paste into the text tool. Instagram's own story fonts still apply on top, so results vary.",
        ],
      },
      {
        heading: "Where they do not work",
        paragraphs: [
          "Your @username only accepts letters, numbers, periods and underscores, so fancy characters will be rejected there. Hashtags written in styled letters are also different characters from the normal hashtag, so they are unlikely to group with posts using the plain version. Keep hashtags in plain text.",
        ],
      },
      {
        heading: "Tips for a bio that people can still read",
        paragraphs: [
          "Styled text grabs attention, but too much of it makes a profile harder to read and harder to find.",
        ],
        list: [
          "Style one line, such as your name or a short title, and keep the rest plain.",
          "Bold Sans and Small Caps are usually the easiest to read on small phone screens.",
          "Keep the words people search for, like your name or business type, in plain text. Search treats styled letters as different characters.",
          "Some styles use characters that count as more than one character, so a styled bio may hit the length limit sooner.",
          "Screen readers can read styled letters badly or skip them. Avoid styling information people need, like contact details.",
        ],
      },
      {
        heading: "Why a style might show as boxes",
        paragraphs: [
          "If a follower's phone has no font that contains a character, it shows an empty box (often called tofu) or a question mark. The bold, italic and cursive styles near the top of the generator are the most widely supported. Decorative alphabets borrowed from other writing systems are less predictable on older devices.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will Instagram ban me for using fancy fonts?",
        answer:
          "Using Unicode characters in your bio or captions is a normal part of the app, and many accounts do it. Instagram's rules are about what you post, not which characters you use. Do not use lookalike letters to impersonate another account or to slip past content filters.",
      },
      {
        question: "Why does my styled bio look different on another phone?",
        answer:
          "Each device draws these characters with its own fonts. The letters are the same, but their shape and spacing change between Android, iPhone and desktop browsers.",
      },
      {
        question: "Can I change the font for my whole profile?",
        answer:
          "No. You can only paste styled characters into text fields. The rest of the app's interface always uses Instagram's own font.",
      },
    ],
    related: ["bold-text", "cursive-fonts", "aesthetic-fonts", "tiny-text", "outline-fonts"],
    guide: { label: "cute couple names and matching bios for Instagram", href: "/blog/cute-couple-names-matching-bios-instagram" },
  },
  {
    slug: "cursive-fonts",
    name: "Cursive Fonts",
    metaTitle: "Cursive Font Generator: Copy and Paste Cursive Text",
    metaDescription:
      "Turn your words into cursive and script text you can copy and paste. Compare regular and bold cursive, plus italic styles. Free and runs in your browser.",
    h1: "Cursive Font Generator",
    intro:
      "Write your text once and see it in script, bold script and italic styles. Copy the cursive version you like and paste it into a post, a message or a profile.",
    category: "cursive",
    sample: "Beautiful moments",
    examples: [
      { label: "Script", plain: "Elegant", styleId: "cursive-script" },
      { label: "Bold script", plain: "Elegant", styleId: "bold-cursive" },
      { label: "Italic", plain: "Elegant", styleId: "italic" },
    ],
    sections: [
      {
        heading: "Script, bold script and italic: which one to choose",
        paragraphs: [
          "The generator offers several cursive-looking styles. They look different because they come from different sets of characters:",
        ],
        list: [
          "Cursive Script is thin and decorative. It looks elegant at large sizes but can be hard to read on small screens.",
          "Bold Cursive has heavier strokes, so it stays readable in profile names and short captions. It is the most popular choice.",
          "Italic and Sans Italic are only slanted, not looped. Use them when you want emphasis without a handwritten look.",
        ],
      },
      {
        heading: "Why some cursive letters look slightly different",
        paragraphs: [
          "In the regular script style, a few letters (such as ℬ, ℰ, ℋ, ℛ and the lowercase ℯ, ℊ and ℴ) come from an older Unicode block called Letterlike Symbols. Those letters were encoded there before the rest of the script alphabet was added, so Unicode left gaps for them in the newer block. Your device may draw them from a different font, which is why they can look a bit out of place next to the other letters.",
          "The bold script style has no such gaps, so it usually looks more consistent.",
        ],
      },
      {
        heading: "This is not joined-up handwriting",
        paragraphs: [
          "Real cursive handwriting links each letter to the next. Unicode text cannot do that: every character is separate, so the letters sit side by side with small gaps. If you need truly joined script for a printed design, use a script font in a design app instead of copy-and-paste text.",
        ],
      },
      {
        heading: "Good places to use cursive text",
        paragraphs: [],
        list: [
          "A name or short title in a social media bio.",
          "One line of a quote or caption that you want to stand out.",
          "Greetings in chat apps, such as a birthday wish.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does cursive text work in WhatsApp and Messenger?",
        answer:
          "Yes, in most cases. Both apps send Unicode text as-is, so the person you message will see cursive letters if their phone has a font for them, which modern phones usually do.",
      },
      {
        question: "Can I make numbers cursive?",
        answer:
          "Unicode has no cursive digits, so numbers stay in their normal form. If you want styled numbers, try the bold, double-struck or bubble styles instead.",
      },
      {
        question: "Why do capital letters look bigger than in a normal font?",
        answer:
          "Script capitals are designed with large swashes. They take up more width, which is normal for this style.",
      },
    ],
    related: ["bold-text", "italic-text", "instagram-fonts", "aesthetic-fonts"],
    guide: { label: "aesthetic fonts for names, bios and captions", href: "/blog/aesthetic-fonts-for-names-bios-captions" },
  },
  {
    slug: "bold-text",
    name: "Bold Text",
    metaTitle: "Bold Text Generator: Bold Font and Letters to Copy and Paste",
    metaDescription:
      "Free bold text generator: turn words into 𝐛𝐨𝐥𝐝 letters for posts, bios and comments with no bold button. Bold serif, bold sans and bold italic fonts.",
    h1: "Bold Text Generator",
    intro:
      "Many apps have no bold button. This generator converts your words into bold Unicode letters that keep their weight wherever you paste them.",
    category: "bold",
    sample: "Important update",
    examples: [
      { label: "Bold serif", plain: "Hiring now", styleId: "bold-serif" },
      { label: "Bold sans", plain: "Hiring now", styleId: "bold-sans" },
      { label: "Bold italic", plain: "Hiring now", styleId: "bold-italic" },
    ],
    sections: [
      {
        heading: "Bold serif or bold sans?",
        paragraphs: [
          "Bold Serif has small strokes at the end of each letter, which looks traditional and a bit formal. Bold Sans is clean and modern, and it tends to match the default fonts used by most apps. If you are not sure, start with Bold Sans. It blends in best with the text around it.",
        ],
      },
      {
        heading: "Where bold text helps",
        paragraphs: [],
        list: [
          "A headline at the top of a longer social media post.",
          "Section labels inside a long caption, such as the name of each step.",
          "A short call to action at the end of a post.",
        ],
      },
      {
        heading: "When to avoid bold Unicode text",
        paragraphs: [
          "Bold Unicode letters are different characters from normal letters. That has real side effects:",
        ],
        list: [
          "Screen readers may read each letter as a math symbol, or skip it. Keep important information in plain text.",
          "Search inside apps and websites often cannot match styled letters to the normal word. Do not bold your name or keywords if you want people to find them.",
          "Hashtags and @mentions written in bold characters will not link correctly.",
          "Resumes, forms and job application systems may reject or garble these characters. Use real formatting in a document editor instead.",
        ],
      },
      {
        heading: "How the bold letters are made",
        paragraphs: [
          "Unicode includes a block called Mathematical Alphanumeric Symbols, created so mathematicians can write bold or italic variables in plain text. The generator swaps each letter for its counterpart in that block. For example, the letter A becomes U+1D400, Mathematical Bold Capital A. Digits have bold versions too, so numbers change as well.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I make text bold on X (Twitter) or LinkedIn without a generator?",
        answer:
          "Neither offers bold formatting for normal posts at the time of writing, which is why people paste Unicode bold text. Check the platform, as features change.",
      },
      {
        question: "Does bold text work with letters like é or ñ?",
        answer:
          "No. Unicode only has bold versions of the basic Latin letters A to Z, Greek letters and digits. Accented letters and other alphabets stay unchanged.",
      },
      {
        question: "Is bold Unicode text bad for SEO on my website?",
        answer:
          "On your own website, use the HTML strong element or CSS for bold instead. Styled Unicode letters are not read as the normal word by search engines or assistive technology.",
      },
    ],
    related: ["instagram-fonts", "cursive-fonts", "italic-text", "double-struck", "strikethrough-text"],
    guide: { label: "why styled names use more characters", href: "/blog/why-styled-names-use-more-characters" },
  },
  {
    slug: "aesthetic-fonts",
    name: "Aesthetic Fonts",
    metaTitle: "Aesthetic Fonts: Vaporwave, Small Caps and Cute Text Styles",
    metaDescription:
      "Copy and paste aesthetic fonts: wide vaporwave text, soft small caps, sparkles, flowers and hearts. Make a calm, stylish look for bios and captions.",
    h1: "Aesthetic Fonts and Text Styles",
    intro:
      "Aesthetic text is about mood: wide spacing, soft lowercase letters and small decorations. Type your words below to see vaporwave, small caps and decorated styles.",
    category: "aesthetic",
    sample: "soft mornings",
    examples: [
      { label: "Vaporwave", plain: "dream state", styleId: "aesthetic-wide" },
      { label: "Spaced small caps", plain: "slow days", styleId: "spaced-small-caps" },
      { label: "Sparkles", plain: "stay golden", styleId: "sparkles" },
    ],
    sections: [
      {
        heading: "What makes text look aesthetic",
        paragraphs: [
          "There is no official aesthetic font. The word usually describes a few visual habits that give text a calm or dreamy feel:",
        ],
        list: [
          "Extra spacing between letters, as in vaporwave text.",
          "Small capitals or all lowercase letters for a softer look.",
          "Small symbols around the text, such as ✿, ♡ or ⋆｡°✩.",
          "Thin, simple shapes like the Sans Serif and Monospace styles.",
        ],
      },
      {
        heading: "How vaporwave text works",
        paragraphs: [
          "Vaporwave text uses fullwidth forms. These characters were created for East Asian typography, where Latin letters are sometimes set at the same width as Chinese, Japanese or Korean characters. Each fullwidth letter takes up a square space, which gives the wide, retro look. Because the characters are wide, a short phrase works better than a full sentence.",
        ],
      },
      {
        heading: "A note on styles borrowed from other writing systems",
        paragraphs: [
          "Styles such as Asian Style, Yi Script and Thai Style use real letters from other alphabets that happen to look like Latin letters. People who read those languages will see random letters, not your words, and screen readers may try to read them in that language. Use them for short decorative text, and keep anything important in plain letters.",
        ],
      },
      {
        heading: "Ideas for using aesthetic text",
        paragraphs: [],
        list: [
          "A one-line mood or motto at the top of your bio.",
          "Section titles in a highlight cover or playlist name.",
          "Short captions for photos with a calm or vintage feel.",
        ],
      },
      {
        heading: "More aesthetic styles to try",
        paragraphs: ["Beyond cursive and wide text, these styles add a soft, cute or dreamy touch:"],
        list: [
          "Butterfly: cursive letters between two text butterflies, Ƹ̵̡Ӝ̵̨̄Ʒ 𝓁𝓊𝓃𝒶 Ƹ̵̡Ӝ̵̨̄Ʒ.",
          "Moon and Stars: soft italic with a moon, ☾ 𝘥𝘳𝘦𝘢𝘮 ⋆｡˚.",
          "Kawaii: a cute hug face before your text, (っ◔◡◔)っ ♥ hi ♥.",
          "Sparkle Between: a tiny sparkle between letters, l✧u✧n✧a.",
          "Hooked and Accented: Latin letters with hooks and accents, like ɭųŋą and ĺúńá.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which aesthetic style is easiest to read?",
        answer:
          "Small Caps and Sans Serif stay closest to normal letter shapes, so they are the easiest to read. Vaporwave is readable but takes a lot of space.",
      },
      {
        question: "Can I combine aesthetic styles with emoji?",
        answer:
          "Yes. Emoji and symbols you type are kept as they are, so you can add them before or after the styled text.",
      },
      {
        question: "Why do the decorations look different on my phone?",
        answer:
          "Symbols such as ✿ or ★ are drawn by your device's fonts. Some phones show them as colorful emoji and others as plain black symbols.",
      },
    ],
    related: ["small-text", "tiny-text", "bubble-letters", "instagram-fonts", "cursive-fonts"],
    guide: { label: "aesthetic fonts for names, bios and captions", href: "/blog/aesthetic-fonts-for-names-bios-captions" },
  },
  {
    slug: "small-text",
    name: "Small Text",
    metaTitle: "Small Text Generator: Small Font and Tiny Letters to Copy",
    metaDescription:
      "Free small text generator: turn words into small font and tiny letters (ᵗⁱⁿʸ, ꜱᴍᴀʟʟ ᴄᴀᴘꜱ) to copy and paste in bios, names and chats. Works in any app.",
    h1: "Small Text Generator: Tiny Text and Small Caps",
    intro:
      "Make your text look smaller with small capitals or raised tiny letters. Type below, then copy the version that fits.",
    category: "small",
    sample: "tiny but mighty",
    examples: [
      { label: "Small caps", plain: "Read more", styleId: "small-caps" },
      { label: "Tiny superscript", plain: "Read more", styleId: "tiny-superscript" },
      { label: "Spaced small caps", plain: "Read more", styleId: "spaced-small-caps" },
    ],
    sections: [
      {
        heading: "Small caps and tiny text are different",
        id: "small-caps",
        paragraphs: [
          "Small Caps uses capital-shaped letters at roughly the height of lowercase letters (ʜᴇʟʟᴏ). It sits on the normal line, so it reads like regular text with a quieter, refined feel.",
          "Tiny Superscript uses raised letters (ʰᵉˡˡᵒ). These sit near the top of the line, like the ² in a footnote or a math power. They look smaller, but they are also harder to read.",
        ],
      },
      {
        heading: "Why some letters do not shrink",
        paragraphs: [
          "Unicode does not include a complete small alphabet. The small capitals come from phonetic letters used by linguists, and the tiny letters come from modifier letters used in phonetic notation. Neither set was designed as a complete alphabet, so a few letters are missing:",
        ],
        list: [
          "There is no small capital X, so a regular x is used.",
          "There is no superscript lowercase q, so the generator uses a similar character (ᑫ) from another script.",
          "Several capitals, such as C, F, Q, S, X, Y and Z, have no superscript form. The generator uses the closest lowercase superscript or leaves the letter as it is.",
        ],
      },
      {
        heading: "Where small text is useful",
        paragraphs: [],
        list: [
          "Quiet labels or credits, such as “ᵖʰᵒᵗᵒ ᵇʸ” under a caption.",
          "A subtle subtitle under a bold name in your bio.",
          "Playful “whisper” text in chats.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is small text accessible?",
        answer:
          "Not very. Tiny letters are hard to read for many people, and screen readers may spell them out one by one. Use it for decoration, not for information people need.",
      },
      {
        question: "Can I make numbers small?",
        answer: "Yes. The Tiny Superscript style converts digits 0 to 9 into superscript numbers such as ¹²³.",
      },
      {
        question: "Does small text change the font size?",
        answer:
          "No. Plain text has no size. These are different characters that are drawn smaller, so they look small anywhere you paste them.",
      },
    ],
    related: ["tiny-text", "aesthetic-fonts", "upside-down-text", "instagram-fonts"],
    guide: { label: "aesthetic fonts for names, bios and captions", href: "/blog/aesthetic-fonts-for-names-bios-captions" },
  },
  {
    slug: "glitch-text",
    name: "Glitch Text",
    metaTitle: "Glitch Text Generator: Creepy Zalgo Text to Copy and Paste",
    metaDescription:
      "Make glitch text (also called zalgo text) with light, medium or heavy distortion. See how combining marks create the effect and where it may be blocked.",
    h1: "Glitch Text Generator",
    intro:
      "Glitch text, also called zalgo text, looks broken and spooky. Pick a light, medium or heavy level, then copy it for a game name, a meme or a Halloween post.",
    category: "glitch",
    sample: "something is wrong",
    examples: [
      { label: "Light", plain: "error", styleId: "light-glitch" },
      { label: "Medium", plain: "error", styleId: "glitch" },
      { label: "Heavy", plain: "error", styleId: "heavy-glitch" },
    ],
    sections: [
      {
        heading: "How glitch text works",
        paragraphs: [
          "Unicode has combining marks: small accents, lines and dots that attach to the character before them. They are normally used for things like the accent in é. Glitch text stacks many of these marks on every letter, above and below, so the text seems to smear across the lines around it.",
          "This generator picks the marks in a fixed pattern, so the same words always produce the same glitch. You can edit your text without the effect jumping around.",
        ],
      },
      {
        heading: "Choosing an intensity",
        paragraphs: [],
        list: [
          "Light Glitch adds two marks per letter. It looks unsettled but stays readable.",
          "Glitch adds four marks per letter. This is a balanced, clearly distorted look.",
          "Heavy Glitch adds nine marks per letter. It covers nearby lines and is best for one or two words.",
          "Glitch Bold combines bold letters with light distortion for game names and titles.",
        ],
      },
      {
        heading: "Where glitch text may not work",
        paragraphs: [
          "Because heavy glitch text can spill over other content, some platforms limit how many combining marks a character can have, or remove them. Usernames on many games and services also reject them. If your glitch text gets cut off or cleaned up, try the Light Glitch style.",
          "Glitch text is very hard to read for people using screen readers, which may read out every mark. Please keep it to short, decorative uses.",
        ],
      },
    ],
    faqs: [
      {
        question: "What does zalgo mean?",
        answer:
          "Zalgo is the internet name for text covered in combining marks. It comes from an early 2000s internet meme about a creepy character, and the name stuck for this style of text.",
      },
      {
        question: "Can glitch text crash my phone?",
        answer:
          "The amounts used here are small and display normally on modern devices. Very large amounts of combining marks can slow down some apps, so the generator keeps the levels moderate.",
      },
      {
        question: "Can I remove the glitch later?",
        answer:
          "Copy your original words instead. Inside the generator, the plain text you typed is always kept, so you can switch to another style at any time.",
      },
    ],
    related: ["upside-down-text", "gothic-fonts", "bold-text", "aesthetic-fonts"],
  },
  {
    slug: "upside-down-text",
    name: "Upside Down Text",
    metaTitle: "Upside Down Text Generator: Flip Your Text and Copy It",
    metaDescription:
      "Flip text upside down or write it backwards, then copy and paste it. Learn which characters are used and why some letters only look almost flipped.",
    h1: "Upside Down Text Generator",
    intro:
      "Type a message and see it flipped upside down (ʇxǝʇ uʍop ǝpᴉsdn) or written backwards. Copy it to confuse a friend or add a playful twist to a post.",
    category: "flip",
    sample: "hello world",
    examples: [
      { label: "Upside down", plain: "turn me over", styleId: "upside-down" },
      { label: "Backwards", plain: "turn me over", styleId: "backwards" },
      { label: "Upside down lowercase", plain: "Turn Me Over", styleId: "upside-down-lowercase" },
    ],
    sections: [
      {
        heading: "How text is flipped",
        paragraphs: [
          "There is no way to rotate plain text. The generator does two things instead. First, it replaces each letter with a character that looks like that letter turned upside down, such as ǝ for e or ɐ for a. Then it reverses the order of the characters, so the message reads correctly when you turn your screen around.",
          "Many of these replacement characters come from the International Phonetic Alphabet, which already contains rotated letter shapes for writing sounds.",
        ],
      },
      {
        heading: "Why some letters look a little off",
        paragraphs: [
          "Not every letter has a true upside-down twin in Unicode. Some are filled with the closest lookalike, and some letters look the same either way (like o, s, x and z). Capital letters have fewer good matches than lowercase letters, so the Upside Down Lowercase style often gives the cleanest result.",
        ],
      },
      {
        heading: "Backwards text",
        paragraphs: [
          "The Backwards style only reverses the order of the characters without changing them, so “hello” becomes “olleh”. It is useful for puzzles and secret messages. It does not mirror letter shapes.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I flip emoji?",
        answer:
          "Emoji are kept as they are, but their position is reversed along with the rest of the text. They will not appear rotated.",
      },
      {
        question: "Can I flip upside-down text back?",
        answer:
          "Paste the flipped text into the box and use the Upside Down style again. Most letters will return to normal, though a few lookalike characters may not reverse perfectly.",
      },
      {
        question: "Does upside-down text work with numbers?",
        answer: "Yes. Digits are flipped using similar-looking characters, for example 7 becomes ㄥ and 6 becomes 9.",
      },
    ],
    related: ["glitch-text", "small-text", "strikethrough-text", "bold-text"],
  },
  {
    slug: "strikethrough-text",
    name: "Strikethrough Text",
    metaTitle: "Strikethrough Text Generator: Cross Out Text to Copy",
    metaDescription:
      "Make strikethrough, underline and crossed-out text you can copy and paste anywhere. See how combining marks draw the line through your letters.",
    h1: "Strikethrough Text Generator",
    intro:
      "Draw a line through your text, underline it or cross it out, then copy and paste it into posts, bios and chats that have no formatting buttons.",
    category: "lines",
    sample: "old price",
    examples: [
      { label: "Strikethrough", plain: "old price", styleId: "strikethrough" },
      { label: "Underline", plain: "important", styleId: "underline" },
      { label: "Crossed out", plain: "mistake", styleId: "crossed-out" },
    ],
    sections: [
      {
        heading: "How strikethrough text works",
        paragraphs: [
          "Unicode has combining marks that draw on top of the character before them. The generator adds a long stroke (U+0336) after every letter, so the line runs through the whole word. Underline and overline styles use other combining marks in the same way.",
          "Because the line is part of the text, it stays when you copy and paste, even in apps that have no strikethrough option.",
        ],
      },
      {
        heading: "Where to use it",
        paragraphs: [],
        list: [
          "Show a price change: s̶a̶l̶e̶ ̶p̶r̶i̶c̶e̶ next to the new one.",
          "Make a joke by crossing out what you “almost” said.",
          "Mark a task as done in a plain-text list.",
        ],
      },
      {
        heading: "Apps with their own strikethrough",
        paragraphs: [
          "WhatsApp chats use ~text~ and YouTube comments use -text- for strikethrough. Use those in chats, and this generator everywhere else.",
        ],
      },
      {
        heading: "More line styles",
        paragraphs: ["The generator also has lighter line effects that use other combining marks:"],
        list: [
          "Dot Below: a small dot under each letter, ḍọṭ.",
          "Tilde Above: a wavy mark over each letter, ñõẽ.",
          "Arrow Below: a thin arrow under each letter, a͢r͢r͢o͢w͢.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why is the line broken between letters on my phone?",
        answer:
          "Each letter gets its own line segment. Some fonts leave tiny gaps between them. The look varies by device and app.",
      },
      {
        question: "Do spaces get a line too?",
        answer: "No. The generator skips spaces, so words stay separated and easy to read.",
      },
    ],
    related: ["underline-text", "glitch-text", "bold-text"],
    guide: { label: "fancy text for YouTube comments, titles and channel names", href: "/blog/fancy-text-for-youtube" },
  },
  {
    slug: "old-english-font",
    name: "Old English Font",
    metaTitle: "Old English Font Generator: Copy and Paste Old English Text",
    metaDescription:
      "Free Old English font generator: turn text into 𝔒𝔩𝔡 𝔈𝔫𝔤𝔩𝔦𝔰𝔥 (gothic, blackletter) letters to copy and paste. Regular and bold styles for names and titles.",
    h1: "Old English (Gothic) Font Generator",
    intro:
      "Write in Old English, also called gothic or blackletter, and copy it for names, captions and titles. Choose regular or bold.",
    category: "fancy",
    sample: "Old English",
    examples: [
      { label: "Old English", plain: "Gothic", styleId: "old-english" },
      { label: "Old English bold", plain: "Gothic", styleId: "old-english-bold" },
      { label: "With stars", plain: "Gothic", styleId: "stars" },
    ],
    sections: [
      {
        heading: "Where gothic letters come from",
        paragraphs: [
          "Blackletter, or Fraktur, was the main European writing style for centuries. Unicode includes complete Fraktur alphabets in its Mathematical Alphanumeric Symbols block, because mathematicians use them as variable names. The generator swaps your letters for those characters.",
          "A few capitals, such as ℭ and ℌ, come from an older Unicode block, so they can look slightly different from the rest of the word on some devices.",
        ],
      },
      {
        heading: "Ideas",
        paragraphs: [],
        list: [
          "Gaming names with a dark or medieval feel.",
          "Headings for music, metal or streetwear captions.",
          "Previewing lettering ideas before a design or tattoo artist creates the final version.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is this a real Old English font?",
        answer:
          "No. These are Unicode characters that look like blackletter. For print or tattoos, ask a designer to use a real blackletter font.",
      },
      {
        question: "Can I read Old English text easily?",
        answer: "Blackletter is harder to read, especially bold. Keep it to a word or two.",
      },
    ],
    related: ["gothic-fonts", "bold-text", "cursive-fonts", "glitch-text"],
    guide: { label: "cool fonts for gaming names", href: "/blog/cool-fonts-for-gaming-names" },
  },
  {
    slug: "bubble-letters",
    name: "Bubble Letters",
    metaTitle: "Bubble Letters Generator: Circle Text to Copy and Paste",
    metaDescription:
      "Make bubble letters and circled text like Ⓑⓤⓑⓑⓛⓔ you can copy and paste. Also try black bubbles, squares and parentheses styles.",
    h1: "Bubble Letters Generator",
    intro: "Put every letter in a bubble, a filled circle or a square, then copy it for names, bios and fun messages.",
    category: "enclosed",
    sample: "Bubble",
    examples: [
      { label: "Bubbles", plain: "Bubble", styleId: "bubbles" },
      { label: "Black bubbles", plain: "Bubble", styleId: "black-bubbles" },
      { label: "Squares", plain: "Bubble", styleId: "squares" },
    ],
    sections: [
      {
        heading: "Where circled letters come from",
        paragraphs: [
          "Unicode's Enclosed Alphanumerics blocks contain letters and numbers inside circles, squares and parentheses. They were made for lists and labels, and they work well as playful text.",
          "Black bubble and square letters only exist as capitals, so the generator turns small letters into capitals for those styles.",
        ],
      },
      {
        heading: "Tips",
        paragraphs: [],
        list: [
          "Bubbles are easy to read for short words, like a name.",
          "Some systems show certain enclosed letters as colourful emoji, especially squared ones.",
          "Numbers have bubble versions too, for example ①②③.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why do some bubble letters look like emoji?",
        answer: "A few enclosed letters double as emoji on some systems, so they appear coloured. That depends on your device.",
      },
      {
        question: "Can I make bubble numbers?",
        answer: "Yes. Type numbers and the Bubbles style converts digits as well.",
      },
    ],
    related: ["outline-fonts", "double-struck", "aesthetic-fonts", "small-text"],
    guide: { label: "why styled names use more characters", href: "/blog/why-styled-names-use-more-characters" },
  },
  {
    slug: "double-struck",
    name: "Double Struck Letters",
    metaTitle: "Double Struck Text Generator: 𝔻𝕠𝕦𝕓𝕝𝕖 𝕊𝕥𝕣𝕦𝕔𝕜 Letters",
    metaDescription:
      "Make double struck (blackboard bold) letters like 𝔻𝕠𝕦𝕓𝕝𝕖 you can copy and paste. Learn where the style comes from and where it works best.",
    h1: "Double Struck Letters Generator",
    intro: "Turn your text into double struck letters, also called blackboard bold, and copy them for names, titles and bios.",
    category: "fancy",
    sample: "Double Struck",
    examples: [
      { label: "Name", plain: "Nova", styleId: "double-struck" },
      { label: "Numbers", plain: "2026", styleId: "double-struck" },
      { label: "Title", plain: "Gaming", styleId: "double-struck" },
    ],
    sections: [
      {
        heading: "What double struck letters are",
        paragraphs: [
          "Double struck letters have an extra line inside their thick strokes. Mathematicians use them for number sets, such as ℝ for real numbers and ℕ for natural numbers, which is why Unicode includes a full alphabet of them.",
          "Seven capitals (ℂ ℍ ℕ ℙ ℚ ℝ ℤ) existed in Unicode earlier, so they come from a different block and may look a little different from the rest of a word.",
        ],
      },
      {
        heading: "Where it looks good",
        paragraphs: [],
        list: ["Gaming names and clan tags.", "Short titles in a bio or caption.", "Numbers, such as a year or jersey number."],
      },
    ],
    faqs: [
      {
        question: "What is blackboard bold?",
        answer: "Another name for double struck letters. It comes from how teachers drew bold letters on a blackboard by doubling a line.",
      },
      {
        question: "Do numbers work?",
        answer: "Yes. Digits 0 to 9 have double struck versions too.",
      },
    ],
    related: ["outline-fonts", "bold-text", "old-english-font", "bubble-letters"],
    guide: { label: "how to create unique gamer tags", href: "/blog/how-to-create-unique-gamer-tags" },
  },
  {
    slug: "gothic-fonts",
    name: "Gothic Fonts",
    metaTitle: "Gothic Fonts: Copy and Paste Gothic Text Generator",
    metaDescription:
      "Make gothic fonts you can copy and paste. Turn your text into dark, blackletter-style gothic letters for names, bios, tattoos ideas and gaming tags.",
    h1: "Gothic Font Generator",
    intro:
      "Type your text and get it in gothic letters: sharp, dark and dramatic, like old manuscripts and metal band logos. The gothic styles are listed first, ready to copy.",
    category: "fancy",
    featured: ["old-english-bold", "old-english", "skulls", "lightning", "runic-style", "stars", "sniper"],
    sample: "Dark Knight",
    examples: [
      { label: "Gamer tag", plain: "Shadow", styleId: "old-english-bold" },
      { label: "Profile name", plain: "Raven Black", styleId: "old-english" },
      { label: "Clan name", plain: "Night Wolves", styleId: "stars" },
    ],
    sections: [
      {
        heading: "What makes a font gothic?",
        paragraphs: [
          "Gothic lettering, also called blackletter, comes from European handwriting of the Middle Ages. Its letters are tall, narrow and built from sharp, broken strokes, which gives text a heavy, dark look.",
          "Today people use the word gothic for that dramatic style in general: band logos, tattoos, horror titles and gaming names. The gothic styles here use the Fraktur letters in Unicode, so they paste as text anywhere.",
        ],
      },
      {
        heading: "Gothic vs Old English",
        paragraphs: [
          "Old English and gothic usually mean the same blackletter look online. Our Old English font page focuses on the classic, formal side of the style. This page collects the darker uses, with decorated gothic styles such as stars and sniper frames for gaming names.",
        ],
      },
      {
        heading: "Tips for gothic text",
        paragraphs: [],
        list: [
          "Use it for one or two words, like a name or title. Long gothic sentences are hard to read.",
          "Bold gothic stands out more on small phone screens than the thin version.",
          "Pair it with a symbol such as ✠, ☠ or † for a darker feel, or try the ready-made Skulls (☠ 𝔇𝔞𝔯𝔨 ☠) and Lightning (ϟ 𝕯𝖆𝖗𝖐 ϟ) styles.",
          "For a Viking or fantasy look, try Runic Style (ᚱᚢᚾᛖ), built from old runic letters.",
          "Keep usernames and hashtags in plain letters so people can still find you.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I use gothic fonts on Instagram and in games?",
        answer:
          "Yes, in most places. These are Unicode characters, so they work in bios, captions, chats and many game names. Some games block special characters, so check the name preview first.",
      },
      {
        question: "Why do some letters look different from the rest?",
        answer:
          "A few gothic capitals (C, H, I, R and Z) come from an older part of Unicode, so some fonts draw them a little differently.",
      },
    ],
    related: ["old-english-font", "bold-text", "glitch-text"],
    guide: { label: "cool fonts for gaming names", href: "/blog/cool-fonts-for-gaming-names" },
  },
  {
    slug: "tiny-text",
    name: "Tiny Text",
    metaTitle: "Tiny Text Generator: Copy and Paste Superscript Letters",
    metaDescription:
      "Make tiny text you can copy and paste. Turn letters into small superscript characters ᵗⁱⁿʸ ᵗᵉˣᵗ for bios, names, captions and cute messages.",
    h1: "Tiny Text Generator",
    intro:
      "Type your text and turn it into tiny letters that sit high on the line, ˡⁱᵏᵉ ᵗʰⁱˢ. The tiny and small styles are listed first, ready to copy.",
    category: "small",
    featured: ["tiny-superscript", "small-caps", "spaced-small-caps"],
    sample: "tiny text",
    examples: [
      { label: "Bio extra", plain: "just vibes", styleId: "tiny-superscript" },
      { label: "Name tag", plain: "Mini", styleId: "tiny-superscript" },
      { label: "Soft caption", plain: "good morning", styleId: "small-caps" },
    ],
    sections: [
      {
        heading: "Superscript letters",
        id: "superscript",
        paragraphs: [
          "Tiny text uses superscript letters: small characters that sit near the top of the line, like the ² in x² or the ™ in a brand name. Unicode includes superscript versions of most letters and numbers, so you can write whole words with them.",
          "Because they are real characters and not formatting, superscript text keeps its look when you paste it into Instagram, TikTok, WhatsApp or a game.",
        ],
      },
      {
        heading: "Where tiny text looks good",
        paragraphs: [],
        list: [
          "A small extra word after your name, like ᵒᶠᶠⁱᶜⁱᵃˡ or ᵇᵃᶜᵏᵘᵖ.",
          "A quiet line at the end of a bio or caption.",
          "Cute replies and whispers in chats.",
          "Footnote-style asides, like a little ᵖˢ at the end of a post.",
        ],
      },
      {
        heading: "Why a few letters are missing",
        paragraphs: [
          "Unicode has no superscript capital Q and no superscript lowercase q, so those letters fall back to a near match or stay normal. Accented letters and emoji are not changed. For text where every letter must shrink, try Small Caps instead.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is tiny text the same as small caps?",
        answer:
          "No. Tiny text uses raised superscript letters (ᵗⁱⁿʸ). Small caps uses capital-shaped letters at lowercase height (ꜱᴍᴀʟʟ) that sit on the normal line, which makes them easier to read.",
      },
      {
        question: "Why is my tiny text hard to read?",
        answer:
          "Superscript letters are very small on purpose. Use them for a word or two, not whole sentences, and keep important information in normal text.",
      },
    ],
    related: ["small-text", "aesthetic-fonts", "cursive-fonts"],
    guide: { label: "aesthetic fonts for names, bios and captions", href: "/blog/aesthetic-fonts-for-names-bios-captions" },
  },
  {
    slug: "outline-fonts",
    name: "Outline Fonts",
    metaTitle: "Outline Fonts: Copy and Paste Hollow and Outlined Letters",
    metaDescription:
      "Make outline fonts you can copy and paste: hollow double-struck letters, circled bubble letters and boxed text for names, bios and titles.",
    h1: "Outline Font Generator",
    intro:
      "Type your text and get it in outlined letters: hollow, circled or boxed. The outline styles are listed first, ready to copy and paste.",
    category: "fancy",
    featured: ["double-struck", "bubbles", "squares", "parentheses"],
    sample: "Outline",
    examples: [
      { label: "Hollow title", plain: "STUDIO", styleId: "double-struck" },
      { label: "Circled name", plain: "Lily", styleId: "bubbles" },
      { label: "Boxed tag", plain: "NEW", styleId: "squares" },
    ],
    sections: [
      {
        heading: "Three kinds of outline text",
        paragraphs: ["Unicode has no true outline font, but three character sets give text an outlined look:"],
        list: [
          "Double struck (𝕆𝕦𝕥𝕝𝕚𝕟𝕖): letters with a hollow inner stroke, first used in maths for number sets like ℝ and ℕ.",
          "Bubble letters (Ⓞⓤⓣⓛⓘⓝⓔ): each letter inside a thin circle.",
          "Squares (🄾🅄🅃🄻🄸🄽🄴): each letter inside a thin box.",
        ],
      },
      {
        heading: "Where outline text works best",
        paragraphs: [
          "Outline styles are bold and graphic, so they work best for short titles, names and labels. Double struck reads most like normal text. Bubble and square letters are more decorative and look best in capitals.",
        ],
      },
      {
        heading: "Why some letters fall back",
        paragraphs: [
          "Square letters only exist as capitals in Unicode, so lowercase letters are changed to capitals. Double struck digits exist, but some older phones show them in a plain font. Test your text on another device if it matters.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I get outline fonts in Instagram or WhatsApp?",
        answer:
          "Yes. Copy a style here and paste it into your bio, caption or chat. The app shows the outlined characters because they are ordinary Unicode text.",
      },
      {
        question: "Why do my square letters look like emoji?",
        answer:
          "Some devices draw the boxed capital letters as coloured emoji tiles. That is the device's choice and changes from phone to phone.",
      },
    ],
    related: ["double-struck", "bubble-letters", "bold-text"],
    guide: { label: "how to create unique gamer tags", href: "/blog/how-to-create-unique-gamer-tags" },
  },
  {
    slug: "italic-text",
    name: "Italic Text",
    metaTitle: "Italic Text Generator: Copy and Paste Italic Font",
    metaDescription:
      "Free italic text generator: turn words into 𝘪𝘵𝘢𝘭𝘪𝘤 letters you can copy and paste into Instagram, Facebook, X and bios that have no italic button.",
    h1: "Italic Text Generator",
    intro:
      "Most apps have no italic button. Type below and copy slanted italic letters that keep their style wherever you paste them.",
    category: "cursive",
    featured: ["sans-italic", "italic", "bold-italic", "sans-bold-italic"],
    sample: "italic text",
    examples: [
      { label: "Quote", plain: "less is more", styleId: "sans-italic" },
      { label: "Book title", plain: "The Little Prince", styleId: "italic" },
      { label: "Strong emphasis", plain: "do not miss this", styleId: "bold-italic" },
    ],
    sections: [
      {
        heading: "Four italic styles",
        paragraphs: [],
        list: [
          "Sans italic (𝘪𝘵𝘢𝘭𝘪𝘤): clean and modern, the easiest to read.",
          "Serif italic (𝑖𝑡𝑎𝑙𝑖𝑐): classic, like italics in a printed book.",
          "Bold italic (𝒊𝒕𝒂𝒍𝒊𝒄): slanted and heavy for strong emphasis.",
          "Sans bold italic (𝙞𝙩𝙖𝙡𝙞𝙘): bold, modern and eye-catching.",
        ],
      },
      {
        heading: "When to use italic text",
        paragraphs: [],
        list: [
          "Quotes and song lyrics in a caption.",
          "Titles of books, films and shows.",
          "A soft emphasis on one word, when bold feels too loud.",
          "A calm, elegant line in a bio.",
        ],
      },
      {
        heading: "Apps with their own italic",
        paragraphs: [
          "WhatsApp makes text italic when you put underscores around it, like _hello_. Discord and Telegram also have built-in italics. Use those in chats, and this generator for Instagram, Facebook, X, TikTok and LinkedIn, which have no italic option.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does one letter look different in serif italic?",
        answer:
          "Unicode has no serif italic small h in the same block as the other letters, so the generator uses the Planck constant symbol ℎ, which looks almost the same.",
      },
      {
        question: "Is italic text the same as cursive?",
        answer:
          "Not quite. Italic letters are slanted versions of normal letters. Cursive (script) letters are joined-up handwriting shapes. Try the cursive font generator for that look.",
      },
    ],
    related: ["cursive-fonts", "bold-text", "underline-text"],
    guide: { label: "how to format text in WhatsApp", href: "/blog/how-to-format-text-in-whatsapp" },
  },
  {
    slug: "underline-text",
    name: "Underline Text",
    metaTitle: "Underline Text Generator: Copy and Paste Underlined Text",
    metaDescription:
      "Free underline text generator: add a line under your text (u̲n̲d̲e̲r̲l̲i̲n̲e̲) and paste it into WhatsApp, Instagram and Facebook, which have no underline button.",
    h1: "Underline Text Generator",
    intro:
      "Type your text and copy it with a line underneath, a double line, a wavy line or a line on top. Paste it anywhere, even in apps with no underline option.",
    category: "lines",
    featured: ["underline", "double-underline", "wavy-underline", "arrow-below", "dot-below", "overline"],
    sample: "underline",
    examples: [
      { label: "Heading", plain: "My links", styleId: "underline" },
      { label: "Important", plain: "read this", styleId: "double-underline" },
      { label: "Playful", plain: "so cute", styleId: "wavy-underline" },
    ],
    sections: [
      {
        heading: "How to underline text in WhatsApp",
        paragraphs: [
          "WhatsApp has bold, italic, strikethrough and monospace formatting, but no underline. To underline a word, type it in the generator above, copy the underlined version and paste it into your chat.",
        ],
      },
      {
        heading: "How underline text works",
        paragraphs: [
          "Unicode has combining marks that draw on the character before them. The underline style adds a low line (U+0332) after every letter, so a line appears under the whole word. Double, wavy and overline styles use other combining marks.",
          "Because the line is part of the text, it stays when you copy and paste.",
        ],
      },
      {
        heading: "Where to use underlined text",
        paragraphs: [],
        list: [
          "A heading in a bio, like a̲b̲o̲u̲t̲ m̲e̲.",
          "The most important words in a long caption or message.",
          "A label in a plain-text list or note.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why is the underline broken between letters?",
        answer:
          "Each letter gets its own short line. Some fonts leave small gaps between them, so the line can look dashed on some phones.",
      },
      {
        question: "Can I underline text on Instagram?",
        answer: "Instagram has no underline button, but you can paste underlined text from this generator into your bio, captions and comments.",
      },
      {
        question: "Which apps have a real underline option?",
        answer: "Discord (__text__) and Telegram (Format menu) have built-in underline. WhatsApp, Instagram, Facebook and TikTok do not.",
      },
    ],
    related: ["strikethrough-text", "italic-text", "bold-text"],
    guide: { label: "how to format text in WhatsApp", href: "/blog/how-to-format-text-in-whatsapp" },
  },
];

export function getFontPage(slug: string): FontPage | undefined {
  return fontPages.find((p) => p.slug === slug);
}
