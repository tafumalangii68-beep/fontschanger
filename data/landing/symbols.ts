import type { SymbolItem } from "@/components/landing/SymbolGrid";
import type { LandingSection } from "@/data/landing/types";

/** Builds symbol items from "char name" pairs. */
const S = (pairs: [string, string][]): SymbolItem[] => pairs.map(([char, name]) => ({ char, name }));

const EMOJI_NOTE =
  "Some symbols, like ❤ and ⭐, can appear as colourful emoji on one device and as plain black symbols on another. Each system decides how to draw them.";

export const SYMBOLS_SECTION: LandingSection = {
  id: "symbols",
  basePath: "/symbols",
  name: "Symbols & Characters",
  hubTitle: "Symbols to Copy and Paste",
  hubMetaTitle: "Symbols Copy and Paste: Hearts, Crowns, Stars and More",
  hubDescription:
    "Copy and paste symbols for names, bios and chats: hearts, crowns, stars, arrows, butterflies, flowers, kaomoji text faces and invisible characters.",
  hubIntro: "Tap any symbol to copy it. Use them to decorate names, bios, captions and messages.",
  hubSections: [
    {
      heading: "How symbols work",
      paragraphs: [
        "Every symbol here is a Unicode character, so it can be pasted almost anywhere you can type. Your device draws it with its own fonts, which is why the same symbol can look a little different on another phone.",
        EMOJI_NOTE,
      ],
    },
  ],
  pages: [
    {
      slug: "hearts",
      name: "Heart Symbols",
      metaTitle: "Heart Symbol Copy and Paste ♡ ♥ ❤: Text Hearts and Emoji",
      metaDescription: "Copy and paste heart symbols ♡ ♥ ❤ ❥ ❣ ღ in one tap: text hearts, heart emoji and cute heart combos for names, bios, captions and messages.",
      h1: "Heart Symbol Copy and Paste",
      intro: "Tap any heart to copy it. Text hearts like ♡ and ♥, colourful heart emoji, and ready-made heart combinations for names, bios and messages.",
      tool: {
        type: "symbols",
        groups: [
          { title: "Text hearts", symbols: S([["♡", "White heart"], ["♥", "Black heart"], ["❤", "Heavy heart"], ["❥", "Rotated heart"], ["❣", "Heart exclamation"], ["❦", "Floral heart"], ["❧", "Rotated floral heart"], ["ღ", "Georgian heart"], ["۵", "Heart-like digit"], ["დ", "Georgian letter"], ["Ꮚ", "Cherokee heart-like"], ["♥︎", "Heart (text style)"]]) },
          { title: "Heart emoji", symbols: S([["💜", "Purple heart"], ["🩷", "Pink heart"], ["💖", "Sparkling heart"], ["💕", "Two hearts"], ["💞", "Revolving hearts"], ["💗", "Growing heart"], ["💓", "Beating heart"], ["💘", "Heart with arrow"], ["🤍", "White heart emoji"], ["🖤", "Black heart emoji"], ["❤️‍🔥", "Heart on fire"], ["💔", "Broken heart"]]) },
          { title: "Heart combos", symbols: S([["♡ ⋆｡˚", "Soft sparkle"], ["꒰♡꒱", "Framed heart"], ["⸜(♡)⸝", "Cheering heart"], ["♡゙", "Heart with mark"], ["❤︎ ⋆", "Heart and star"], ["(っ◔◡◔)っ ♥", "Hug with heart"]]) },
        ],
      },
      sections: [
        { heading: "Using heart symbols", paragraphs: ["Put a heart on each side of a name, like ♡ Sara ♡, or use one at the end of a bio line. Text hearts (♡ ♥) look the same as your text colour; emoji hearts are coloured.", EMOJI_NOTE] },
        {
          heading: "Text hearts vs heart emoji",
          paragraphs: [
            "Text hearts such as ♡, ♥, ❥ and ღ are simple characters. They take the colour and size of the text around them, so they look neat in names, game tags and minimal bios.",
            "Heart emoji such as ❤️, 💕 and 🫶 are small coloured pictures. They stand out more in captions and chats, but many games and username fields do not accept them.",
          ],
        },
        {
          heading: "Popular heart symbols and their names",
          paragraphs: [],
          list: [
            "♡ White heart: an outline heart, soft and minimal.",
            "♥ Black heart suit: the solid heart from playing cards.",
            "❤ Heavy black heart: often shown as a red emoji ❤️.",
            "❥ Rotated heavy heart bullet: a heart with a tail, nice before a name.",
            "❣ Heart exclamation: a heart with a dot below it.",
            "ღ Georgian letter “ghani”: not a heart in Unicode, but widely used as one because of its shape.",
          ],
        },
        {
          heading: "Heart ideas for names and bios",
          paragraphs: ["Copy one of these and swap in your own words:"],
          list: ["♡ Sara ♡", "❥ Ali", "ღ always smiling ღ", "♥︎ love you to the moon ☾", "Sara ♡ Ali (for couples)"],
        },
        {
          heading: "How to type a heart symbol",
          paragraphs: [
            "The quickest way is to copy one from this page. On many Windows PCs you can also hold Alt and press 3 on the number pad to type ♥. On a phone, the emoji keyboard has coloured hearts, and some keyboards turn <3 into ❤️ as you type.",
          ],
        },
      ],
      faqs: [
        { question: "What is the difference between ♡ and ❤?", answer: "♡ is an outline heart and ♥ is a solid one; both follow your text colour. ❤ often turns into a red emoji, depending on the app." },
        { question: "Can I add hearts to my name in games?", answer: "Many games accept ♡ and ♥ in display names. Check the preview before you confirm." },
        { question: "How do I copy a heart symbol?", answer: "Tap any heart on this page and it is copied straight away. Then long-press in your app and choose Paste." },
        { question: "Why does my heart show as a box?", answer: "The device you are viewing it on has no font that includes that heart. ♡ and ♥ are the safest choices because almost every device supports them." },
      ],
      related: ["crowns", "butterflies-flowers", "kaomoji", "music-symbols"],
      seeAlso: [
        { label: "Stylish names for girls", href: "/names/girls" },
        { label: "Aesthetic fonts for names, bios and captions", href: "/blog/aesthetic-fonts-for-names-bios-captions" },
        { label: "Cute couple names and matching bios", href: "/blog/cute-couple-names-matching-bios-instagram" },
        { label: "Why styled names use more characters", href: "/blog/why-styled-names-use-more-characters" },
      ],
    },
    {
      slug: "crowns",
      name: "Crown Symbols",
      metaTitle: "Crown Symbol Copy and Paste: ♔ ♕ ♚ ♛ 👑 King & Queen",
      metaDescription: "Copy and paste crown symbols ♔ ♕ ♚ ♛ 👑 in one tap. King and queen crown text symbols, crown emoji and royal symbols like ⚜ for names, bios and games.",
      h1: "Crown Symbol Copy and Paste",
      intro: "Tap any crown to copy it. King and queen crown symbols that work as text, the 👑 emoji, and royal symbols for stylish names and bios.",
      tool: {
        type: "symbols",
        groups: [
          { title: "Crowns", symbols: S([["♛", "Black queen"], ["♚", "Black king"], ["♕", "White queen"], ["♔", "White king"], ["👑", "Crown emoji"], ["ᥫ᭡", "Crown-like mark"]]) },
          { title: "Royal symbols", symbols: S([["⚜", "Fleur-de-lis"], ["✠", "Maltese cross"], ["♜", "Rook"], ["♞", "Knight"], ["✦", "Four-point star"], ["❂", "Sun"]]) },
          { title: "Crown combos", symbols: S([["♛ ♛", "Twin crowns"], ["꧁♛꧂", "Winged crown"], ["『♚』", "Framed king"], ["★彡♛彡★", "Star crown"], ["⚜ ♕ ⚜", "Royal queen"], ["👑⃝", "Circled crown"]]) },
        ],
      },
      sections: [
        {
          heading: "King and queen crown symbols",
          paragraphs: [
            "The crown symbols ♔ ♕ ♚ ♛ come from chess, where they mark the king and the queen. They are the most widely supported crowns and look much the same on every phone.",
          ],
          list: [
            "♔ White king: an outline crown.",
            "♚ Black king: a solid crown, the most popular choice for names.",
            "♕ White queen: an outline queen crown.",
            "♛ Black queen: a solid queen crown.",
          ],
        },
        {
          heading: "Crown text symbol vs crown emoji",
          paragraphs: [
            "♔ ♕ ♚ ♛ are text symbols, so they follow your text colour and fit neatly next to letters. They work in more places, including many game names.",
            "👑 is an emoji. It is gold and colourful, but its look changes from device to device, and some games and username fields do not accept emoji.",
            EMOJI_NOTE,
          ],
        },
        {
          heading: "Crown name ideas",
          paragraphs: ["Copy one and replace the name with yours:"],
          list: ["♚ King ♚", "♛ Queen Sara ♛", "꧁♔ Ali ♔꧂", "『♚』Shadow", "👑 Royal Noor 👑"],
        },
        {
          heading: "How to type a crown symbol",
          paragraphs: [
            "Most keyboards have no crown key, so the easiest way is to copy one from this page. On a phone, 👑 is in the emoji keyboard. In Microsoft Word you can type 265A and press Alt+X to get ♚. On a Mac, press Control+Command+Space and search for “crown” or “chess”.",
          ],
        },
      ],
      faqs: [
        { question: "Which crown is for a king and which for a queen?", answer: "♔ and ♚ are kings; ♕ and ♛ are queens. Most people use them interchangeably as crowns." },
        { question: "Will crowns work in Free Fire or PUBG names?", answer: "Often yes. Text crowns like ♚ are accepted more often than 👑. Test the name preview in the game before confirming." },
        { question: "Is there a crown symbol that is not an emoji?", answer: "Yes. ♔ ♕ ♚ ♛ are text symbols, not emoji, so they stay the colour of your text." },
        { question: "How do I copy a crown symbol?", answer: "Tap any crown on this page and it is copied. Then paste it into your name, bio or message." },
      ],
      related: ["hearts", "stars-arrows", "kaomoji", "name-symbols"],
      seeAlso: [
        { label: "Royal names", href: "/names/royal" },
        { label: "Cool fonts for gaming names", href: "/blog/cool-fonts-for-gaming-names" },
      ],
    },
    {
      slug: "stars-arrows",
      name: "Star & Arrow Symbols",
      metaTitle: "Star and Arrow Symbols Copy and Paste: ★ ✦ ➜ ⇢ and More",
      metaDescription: "Copy and paste star symbols ★ ☆ ✦ ✧ ⋆ and arrow symbols ➜ ⇢ ↳ ➤ in one tap. Text stars, star emoji and arrows for bios, lists, names and captions.",
      h1: "Star and Arrow Symbols",
      intro: "Stars for decoration and arrows for bios and lists. Tap any symbol to copy it.",
      tool: {
        type: "symbols",
        groups: [
          { title: "Stars", symbols: S([["★", "Black star"], ["☆", "White star"], ["✦", "Four-point star"], ["✧", "White four-point star"], ["✩", "Outlined star"], ["✪", "Circled star"], ["✯", "Pinwheel star"], ["✰", "Shadowed star"], ["⋆", "Small star"], ["⭐", "Star emoji"], ["🌟", "Glowing star"], ["✨", "Sparkles"]]) },
          { title: "Arrows", symbols: S([["➜", "Heavy arrow"], ["➤", "Arrowhead"], ["➳", "Feathered arrow"], ["⇢", "Dashed arrow"], ["↳", "Down then right"], ["→", "Right arrow"], ["←", "Left arrow"], ["↑", "Up arrow"], ["↓", "Down arrow"], ["⟶", "Long arrow"], ["⇨", "White arrow"], ["↻", "Clockwise arrow"]]) },
        ],
      },
      sections: [{ heading: "Ideas", paragraphs: ["Use ↳ or ➜ at the start of bio lines, and ✦ or ⋆ as dividers. A row like ⋆ ✦ ⋆ makes a neat section break in captions."] }],
      faqs: [
        { question: "Why does ⭐ look different from ★?", answer: "⭐ is an emoji with colour; ★ is a text symbol that follows your text colour." },
        { question: "Which arrow is best for bios?", answer: "↳ and ➜ are popular because they are clear and widely supported." },
      ],
      related: ["hearts", "crowns", "butterflies-flowers", "music-symbols"],
      seeAlso: [{ label: "Aesthetic fonts for names, bios and captions", href: "/blog/aesthetic-fonts-for-names-bios-captions" }],
    },
    {
      slug: "butterflies-flowers",
      name: "Butterfly & Flower Symbols",
      metaTitle: "Butterfly and Flower Symbols Copy and Paste: 🦋 ✿ ❀ and More",
      metaDescription: "Copy butterfly and flower symbols like 🦋 ✿ ❀ ❁ 🌸 for aesthetic names, bios and captions. Tap any symbol to copy.",
      h1: "Butterfly and Flower Symbols",
      intro: "Soft flower and butterfly symbols for aesthetic names and bios. Tap any symbol to copy it.",
      tool: {
        type: "symbols",
        groups: [
          { title: "Flowers", symbols: S([["✿", "Black florette"], ["❀", "White florette"], ["❁", "Eight-petal flower"], ["✾", "Six-petal flower"], ["❃", "Teardrop flower"], ["✽", "Teardrop asterisk"], ["🌸", "Cherry blossom"], ["🌷", "Tulip"], ["🌼", "Blossom"], ["🌹", "Rose"], ["💐", "Bouquet"], ["🌺", "Hibiscus"]]) },
          { title: "Butterflies and nature", symbols: S([["🦋", "Butterfly"], ["Ƹ̵̡Ӝ̵̨̄Ʒ", "Text butterfly"], ["☘", "Shamrock"], ["🍃", "Leaves"], ["☁", "Cloud"], ["☾", "Moon"]]) },
        ],
      },
      sections: [{ heading: "Ideas", paragraphs: ["Pair ✿ or ❀ with small caps or cursive letters for a soft look, for example ✿ sara ✿.", EMOJI_NOTE] }],
      faqs: [
        { question: "Is there a butterfly that is not an emoji?", answer: "Unicode has no plain butterfly symbol, so people build one from letters and marks, like Ƹ̵̡Ӝ̵̨̄Ʒ. Some apps may display it unevenly." },
        { question: "Which flowers look the same on every phone?", answer: "Text flowers like ✿ ❀ ❁ follow your text colour and look more consistent than emoji flowers." },
      ],
      related: ["hearts", "stars-arrows", "kaomoji", "emoji-symbols"],
      seeAlso: [
        { label: "Aesthetic usernames", href: "/names/aesthetic-usernames" },
        { label: "Aesthetic fonts for names, bios and captions", href: "/blog/aesthetic-fonts-for-names-bios-captions" },
      ],
    },
    {
      slug: "kaomoji",
      name: "Kaomoji (Text Faces)",
      metaTitle: "Kaomoji Copy and Paste: Cute Text Faces ( ◕‿◕ )",
      metaDescription: "Copy and paste kaomoji text faces: happy, love, sad, shrug and more. Japanese-style emoticons made from characters. Tap any face to copy it.",
      h1: "Kaomoji: Cute Text Faces",
      intro: "Kaomoji are Japanese-style faces made from characters. Tap any face to copy it.",
      tool: {
        type: "symbols",
        groups: [
          { title: "Happy", symbols: S([["(◕‿◕)", "Happy"], ["(｡◕‿◕｡)", "Sweet smile"], ["(✿◠‿◠)", "Flower smile"], ["٩(◕‿◕)۶", "Cheering"], ["(＾▽＾)", "Grin"], ["ヽ(•‿•)ノ", "Yay"]]) },
          { title: "Love", symbols: S([["(♡‿♡)", "Heart eyes"], ["(っ◔◡◔)っ ♥", "Hug"], ["(˘³˘)♥", "Kiss"], ["♡(ӦｖӦ｡)", "Smitten"], ["(づ｡◕‿‿◕｡)づ", "Big hug"], ["( ˘ ³˘)♥", "Blowing a kiss"]]) },
          { title: "Other moods", symbols: S([["¯\\_(ツ)_/¯", "Shrug"], ["(╥﹏╥)", "Crying"], ["(ಠ_ಠ)", "Disapproval"], ["(╯°□°)╯︵ ┻━┻", "Table flip"], ["(⌐■_■)", "Cool"], ["(・_・;)", "Nervous"]]) },
        ],
      },
      sections: [{ heading: "About kaomoji", paragraphs: ["Kaomoji (顔文字, “face characters”) come from Japan and are read upright, unlike Western smileys such as :) that are read sideways. They are made from ordinary Unicode characters, so they work wherever you can type."] }],
      faqs: [
        { question: "Why do some kaomoji look broken?", answer: "They use characters from different alphabets. If your device or font is missing one, part of the face may show as a box." },
        { question: "How do I type the shrug?", answer: "Tap it above to copy ¯\\_(ツ)_/¯. In some chat apps the backslash disappears; add a second backslash if that happens." },
      ],
      related: ["hearts", "stars-arrows", "emoji-symbols", "invisible-character"],
    },
    {
      slug: "emoji-symbols",
      name: "Emoji Symbols",
      metaTitle: "Emoji Symbols Copy and Paste: Faces, Hearts, Hands and More",
      metaDescription:
        "Copy and paste emoji symbols for bios, names, captions and chats: smileys, hearts, hands, nature, sparkles and gaming emoji. Tap any emoji to copy it.",
      h1: "Emoji Symbols to Copy and Paste",
      intro: "Tap any emoji to copy it, or copy a whole row at once. Use them to finish a bio, decorate a name or add feeling to a caption.",
      tool: {
        type: "symbols",
        groups: [
          { title: "Smileys", symbols: S([["😊", "Smiling face"], ["😂", "Tears of joy"], ["🥰", "Smiling with hearts"], ["😎", "Sunglasses"], ["🤩", "Star-struck"], ["😇", "Halo"], ["🥺", "Pleading face"], ["😴", "Sleeping"], ["🤔", "Thinking"], ["😏", "Smirk"], ["🙃", "Upside-down face"], ["😭", "Loudly crying"]]) },
          { title: "Hearts and love", symbols: S([["❤️", "Red heart"], ["💜", "Purple heart"], ["🤍", "White heart"], ["🖤", "Black heart"], ["💖", "Sparkling heart"], ["💕", "Two hearts"], ["💞", "Revolving hearts"], ["💘", "Heart with arrow"], ["💌", "Love letter"], ["🫶", "Heart hands"], ["😘", "Blowing a kiss"], ["💍", "Ring"]]) },
          { title: "Hands", symbols: S([["👋", "Waving hand"], ["👍", "Thumbs up"], ["🙌", "Raising hands"], ["👏", "Clapping"], ["🙏", "Folded hands"], ["✌️", "Victory hand"], ["🤞", "Crossed fingers"], ["👌", "OK hand"], ["💪", "Flexed arm"], ["🤝", "Handshake"], ["👉", "Pointing right"], ["✍️", "Writing hand"]]) },
          { title: "Nature and weather", symbols: S([["🌸", "Cherry blossom"], ["🌷", "Tulip"], ["🌹", "Rose"], ["🌻", "Sunflower"], ["🍀", "Four leaf clover"], ["🦋", "Butterfly"], ["🌙", "Crescent moon"], ["☀️", "Sun"], ["🌈", "Rainbow"], ["❄️", "Snowflake"], ["🔥", "Fire"], ["🌊", "Wave"]]) },
          { title: "Sparkles and stars", symbols: S([["✨", "Sparkles"], ["⭐", "Star"], ["🌟", "Glowing star"], ["💫", "Dizzy"], ["⚡", "Lightning"], ["💎", "Gem"], ["👑", "Crown"], ["🎀", "Ribbon"], ["🎉", "Party popper"], ["🏆", "Trophy"], ["💯", "Hundred points"], ["✅", "Check mark"]]) },
          { title: "Gaming and fun", symbols: S([["🎮", "Game controller"], ["🕹️", "Joystick"], ["🎯", "Direct hit"], ["⚔️", "Crossed swords"], ["🛡️", "Shield"], ["💣", "Bomb"], ["💀", "Skull"], ["👻", "Ghost"], ["👾", "Alien monster"], ["🤖", "Robot"], ["🐉", "Dragon"], ["🚀", "Rocket"]]) },
        ],
      },
      sections: [
        {
          heading: "Emoji vs text symbols",
          paragraphs: [
            "Emoji are colourful pictures that every modern phone and computer can show. Text symbols such as ♡, ★ and ✿ are simpler characters that take the colour of the text around them. Both are Unicode, so both can be copied and pasted.",
            EMOJI_NOTE,
          ],
        },
        {
          heading: "Tips for using emoji in names and bios",
          paragraphs: [],
          list: [
            "One or two emoji are enough. Too many make a bio hard to read.",
            "Put emoji at the start or end of a line, not between letters of your name.",
            "Many games and usernames do not accept emoji. Use text symbols like ★ or ♛ there instead.",
            "Emoji count as more than one character in many apps, so they use up bio limits quickly.",
          ],
        },
      ],
      faqs: [
        { question: "Why does an emoji look different on my friend's phone?", answer: "Apple, Google, Samsung and others each draw their own emoji designs. The meaning is the same, but the picture changes between devices." },
        { question: "Why do I see a box instead of an emoji?", answer: "That device is too old to know the emoji. Newer emoji need an up-to-date phone or browser to show." },
      ],
      related: ["hearts", "stars-arrows", "kaomoji", "music-symbols"],
      seeAlso: [{ label: "Text decorator", href: "/text-decorator" }],
    },
    {
      slug: "invisible-character",
      name: "Invisible Character (Blank Name)",
      metaTitle: "Invisible Character Copy and Paste (Blank Name, Empty Text)",
      metaDescription: "Copy an invisible character ( ㅤ ) in one tap for a blank name, empty message or invisible text. Hangul filler, braille blank and other empty characters.",
      h1: "Invisible Character Copy and Paste",
      intro: "Tap a button to copy an invisible character, also called an empty or blank character. Use it for a blank name, an empty message or extra spacing. The character itself has no visible shape.",
      tool: {
        type: "symbols",
        groups: [
          {
            title: "Invisible and blank characters",
            symbols: [
              { char: "ㅤ", name: "Hangul filler", display: "U+3164" },
              { char: "⠀", name: "Braille blank", display: "U+2800" },
              { char: "ᅟ", name: "Hangul choseong filler", display: "U+115F" },
              { char: " ", name: "Em space", display: "U+2003" },
              { char: " ", name: "No-break space", display: "U+00A0" },
              { char: "​", name: "Zero width space", display: "U+200B" },
            ],
          },
        ],
      },
      sections: [
        {
          heading: "Invisible character, empty character, blank text: what's the difference?",
          paragraphs: [
            "They are all names for the same idea: a character you can copy and paste that shows nothing on screen. People search for it as invisible character, empty character, blank character, invisible text, invisible letter or blank space. Every button on this page copies one of them.",
            "Unlike a normal space, these are real Unicode characters, so apps are less likely to delete them when you save.",
          ],
        },
        {
          heading: "Where people use invisible text",
          paragraphs: [],
          list: [
            "A blank or invisible name in games such as Free Fire, PUBG or Among Us, where the game allows it.",
            "An empty-looking message in chat apps.",
            "Extra space or an empty line in an Instagram bio or caption, where normal spaces get removed.",
            "Spacing out a styled name, like ♡ㅤSaraㅤ♡.",
          ],
        },
        {
          heading: "Which one should I use?",
          paragraphs: [
            "Apps often trim normal spaces, so a name made only of spaces is rejected. Characters such as the Hangul filler (U+3164) and the braille blank (U+2800) are real letters or symbols that simply have no visible shape, so some apps and games accept them where a space is not allowed.",
            "Zero width characters take up no space at all and are often removed by apps. Results vary by app and change with updates, so try one character at a time.",
          ],
        },
        {
          heading: "How to make a blank name",
          id: "blank-names",
          paragraphs: ["A blank name is a name made of one invisible character, so it looks empty in a game lobby or chat list. To make one:"],
          list: [
            "Tap Hangul filler (U+3164) above to copy it. It is accepted most often.",
            "Open the name or nickname box in your game or app, delete the old name and paste.",
            "If the app says the name is too short, paste the character two or three times.",
            "If it is rejected, go back and try the braille blank (U+2800) instead.",
          ],
        },
        { heading: "Use them fairly", paragraphs: ["Blank names can confuse other players and are not allowed in every game or app. Never use invisible characters to pretend to be someone else or to hide links."] },
      ],
      faqs: [
        { question: "Why was my blank name rejected?", answer: "The app removes or blocks that character. Try a different one from the list, for example U+2800 instead of U+3164." },
        { question: "Can I send an empty WhatsApp message?", answer: "Some people paste a braille blank (U+2800) to do this. Whether it sends depends on the app version." },
        { question: "How do I copy something I can't see?", answer: "Tap a button on this page. The button shows the character's name and code, and tapping it copies the invisible character itself. Paste it and the cursor moves, even though nothing appears." },
        { question: "Is an invisible character the same as a space?", answer: "No. A space is often trimmed or blocked by apps, especially at the start or end of a name. Invisible characters like U+3164 count as letters or symbols, so they are kept more often." },
        { question: "Which invisible character works best for a blank name?", answer: "Try the Hangul filler (U+3164) first; it is accepted most often. If the app rejects it, try the braille blank (U+2800)." },
      ],
      related: ["kaomoji", "hearts", "stars-arrows"],
      seeAlso: [
        { label: "How to change your Free Fire name", href: "/blog/how-to-change-free-fire-name" },
        { label: "How fancy text works", href: "/blog/how-fancy-font-generators-work" },
      ],
    },
    {
      slug: "name-symbols",
      name: "Name Symbols ꧁꧂",
      metaTitle: "Name Symbols Copy and Paste: ꧁꧂ ༒ ࿐ for Stylish Names",
      metaDescription:
        "Copy stylish name symbols like ꧁꧂ ༺༻ ༒ ࿐ ☬ 彡 for Free Fire, PUBG and Instagram names. Side decorations, gaming symbols and ready frames in one tap.",
      h1: "Name Symbols to Copy and Paste ꧁꧂",
      intro:
        "The symbols behind stylish gaming and Instagram names. Tap to copy a side decoration, a gaming symbol or a ready-made frame, then put your name in the middle.",
      tool: {
        type: "symbols",
        groups: [
          {
            title: "Side decorations",
            symbols: S([["꧁", "Javanese left ornament"], ["꧂", "Javanese right ornament"], ["༺", "Tibetan left ornament"], ["༻", "Tibetan right ornament"], ["『", "White corner bracket left"], ["』", "White corner bracket right"], ["【", "Black lenticular left"], ["】", "Black lenticular right"], ["«", "Left guillemet"], ["»", "Right guillemet"], ["⫷", "Double left angle"], ["⫸", "Double right angle"]]),
          },
          {
            title: "Popular name symbols",
            symbols: S([["༒", "Tibetan mark"], ["࿐", "Tibetan swirl"], ["ꦿ", "Javanese sign"], ["☬", "Khanda"], ["彡", "Hair strokes"], ["乂", "Cross"], ["ツ", "Smile"], ["亗", "Pray"], ["♆", "Trident"], ["✿", "Flower"], ["★", "Star"], ["✰", "Shadowed star"]]),
          },
          {
            title: "Gaming symbols",
            symbols: S([["☠", "Skull and crossbones"], ["⚔", "Crossed swords"], ["✪", "Circled star"], ["⚡", "Lightning"], ["♛", "Queen crown"], ["♚", "King crown"], ["✞", "Cross"], ["☯", "Yin yang"], ["⚜", "Fleur-de-lis"], ["ᶜʳᵃᶻʸ", "Tiny crazy"], ["ᴳᵒᵈ", "Tiny God"], ["ᴾᴿᴼ", "Tiny PRO"]]),
          },
          {
            title: "Ready frames (put your name in the middle)",
            symbols: S([["꧁ ꧂", "Javanese frame"], ["꧁༒ ༒꧂", "Royal frame"], ["꧁☬ ☬꧂", "Khanda frame"], ["༺ ༻", "Tibetan frame"], ["★彡 彡★", "Star frame"], ["乂 乂", "Cross frame"], ["『 』", "Bracket frame"], ["࿐ ࿐", "Swirl frame"], ["☠ ☠", "Skull frame"], ["⚔ ⚔", "Sword frame"]]),
          },
        ],
      },
      sections: [
        {
          heading: "How to make a stylish name with symbols",
          paragraphs: [],
          list: [
            "Copy a ready frame, such as ꧁༒ ༒꧂.",
            "Paste it into the name box in your game or app.",
            "Put the cursor in the space in the middle and type your name.",
            "For an extra touch, style your name first in the font generator, then paste it inside the frame: ꧁༒ 𝓢𝓱𝓪𝓭𝓸𝔀 ༒꧂.",
          ],
        },
        {
          heading: "Name ideas to copy",
          paragraphs: [],
          list: ["꧁༒☬ Shadow ☬༒꧂", "★彡 Lucky 彡★", "乂 KillerX 乂", "『 Noor 』", "࿐ Ayan ࿐", "☠ Venom ☠", "ᴾᴿᴼ Ali ツ"],
        },
        {
          heading: "Where do these symbols come from?",
          paragraphs: [
            "Most of them are letters and marks from real writing systems. ꧁ and ꧂ come from Javanese script, ༒ and ࿐ from Tibetan, and 彡 and 乂 from Chinese and Japanese characters. Players borrowed them because they look like wings, swirls and frames.",
            "Because they come from less common scripts, a few of them can show as empty boxes on older phones or in some games. If that happens, choose a simpler symbol like ★ or ♛.",
          ],
        },
        {
          heading: "Name length limits",
          paragraphs: [
            "Game names are short. Free Fire and PUBG Mobile allow only a small number of characters, and each symbol uses up part of that limit. Keep frames simple and check the in-game preview before you pay for a name change.",
          ],
        },
      ],
      faqs: [
        { question: "Do these symbols work in Free Fire and PUBG?", answer: "Many of them do, especially ꧁꧂, ༒, ☬ and 彡. Games update their rules, so always check the name preview before confirming." },
        { question: "Why does a symbol show as a box?", answer: "That device or game has no font for the symbol. Try a more common symbol such as ★, ♛ or ✿." },
        { question: "Can I use name symbols on Instagram?", answer: "Yes, in your Name field and bio. Your @username only accepts letters, numbers, dots and underscores, so symbols cannot go there." },
      ],
      related: ["crowns", "stars-arrows", "invisible-character"],
      seeAlso: [
        { label: "Free Fire stylish names", href: "/gaming-names/free-fire" },
        { label: "PUBG / BGMI names", href: "/gaming-names/pubg-bgmi" },
        { label: "How to change your Free Fire name", href: "/blog/how-to-change-free-fire-name" },
        { label: "Cool fonts for gaming names", href: "/blog/cool-fonts-for-gaming-names" },
        { label: "How to create unique gamer tags", href: "/blog/how-to-create-unique-gamer-tags" },
      ],
    },
    {
      slug: "music-symbols",
      name: "Music Symbols",
      metaTitle: "Music Symbols Copy and Paste: ♪ ♫ ♬ 𝄞 🎵 Notes and More",
      metaDescription:
        "Copy and paste music symbols in one tap: music notes ♪ ♫ ♬ ♩, treble clef 𝄞, sharps and flats ♯ ♭, music emoji 🎵 🎧 and “now playing” bars for bios.",
      h1: "Music Symbols to Copy and Paste",
      intro:
        "Tap any symbol to copy it. Music notes, clefs, instrument emoji and aesthetic “now playing” bars for bios, captions, playlists and song lyrics.",
      tool: {
        type: "symbols",
        groups: [
          {
            title: "Music notes",
            symbols: S([["♪", "Eighth note"], ["♫", "Beamed eighth notes"], ["♬", "Beamed sixteenth notes"], ["♩", "Quarter note"], ["𝅘𝅥𝅮", "Musical eighth note"], ["𝅗𝅥", "Half note"], ["𝅝", "Whole note"], ["♭", "Flat"], ["♮", "Natural"], ["♯", "Sharp"], ["𝄞", "Treble clef"], ["𝄢", "Bass clef"]]),
          },
          {
            title: "Music emoji",
            symbols: S([["🎵", "Musical note"], ["🎶", "Musical notes"], ["🎧", "Headphones"], ["🎤", "Microphone"], ["🎼", "Musical score"], ["🎸", "Guitar"], ["🎹", "Piano"], ["🎻", "Violin"], ["🎷", "Saxophone"], ["🎺", "Trumpet"], ["🥁", "Drum"], ["📻", "Radio"]]),
          },
          {
            title: "Player buttons",
            symbols: S([["▶", "Play"], ["❚❚", "Pause"], ["■", "Stop"], ["⏮", "Previous"], ["⏭", "Next"], ["⇆", "Shuffle"], ["↻", "Repeat"], ["◁", "Back"], ["▷", "Forward"], ["🔊", "Speaker loud"], ["🔉", "Speaker"], ["♡", "Like"]]),
          },
          {
            title: "Now playing bars",
            symbols: S([
              ["▶ ●━━━━━━─────── 1:24 / 3:45", "Progress bar"],
              ["⇆ ◁ ❚❚ ▷ ↻", "Player controls"],
              ["0:42 ━━━━●────── 3:15", "Song timer"],
              ["ılıılıılıılıılıılı", "Sound wave"],
              ["♪ ♫ ♬ ♪ ♫ ♬", "Notes row"],
              ["🎧 now playing ♪", "Now playing"],
            ]),
          },
        ],
      },
      sections: [
        {
          heading: "Ideas for music symbols",
          paragraphs: [],
          list: [
            "Put ♪ or 🎧 next to your name if you make or love music: ♪ Ayan ♪.",
            "Add a “now playing” bar under a song quote in your bio or story.",
            "Use ♫ at the start and end of lyrics in a caption.",
            "Name a playlist with notes, like ♬ late night drives ♬.",
          ],
        },
        {
          heading: "Text music notes vs music emoji",
          paragraphs: [
            "♪ ♫ ♬ ♩ are text symbols. They follow your text colour and fit neatly between letters, so they work well in names and game tags. 🎵 🎶 🎧 are emoji: colourful, but their look changes between devices and some games do not accept them.",
            "Musical symbols like 𝄞 and 𝅘𝅥𝅮 come from a special Unicode block for sheet music. Older phones may show them as boxes, so use ♪ and ♫ when it matters.",
          ],
        },
        {
          heading: "Where music symbols work",
          paragraphs: [
            "Instagram and TikTok bios, WhatsApp About and status, YouTube descriptions, Discord names and Spotify or YouTube Music playlist names all accept these symbols, because they are ordinary Unicode text.",
          ],
        },
      ],
      faqs: [
        { question: "How do I type a music note symbol?", answer: "The easiest way is to tap one on this page to copy it. On a phone, the emoji keyboard has 🎵 and 🎶. On many Windows PCs, Alt+13 on the number pad types ♪ and Alt+14 types ♫." },
        { question: "What is the difference between ♪ and ♫?", answer: "♪ is a single eighth note. ♫ is two eighth notes joined by a beam. Both are widely supported." },
        { question: "Why does the treble clef show as a box?", answer: "𝄞 is in a less common part of Unicode, and some devices have no font for it. Use ♪ or ♫ instead if your friends see boxes." },
      ],
      related: ["hearts", "stars-arrows", "emoji-symbols"],
      seeAlso: [
        { label: "Aesthetic fonts", href: "/fonts/aesthetic-fonts" },
        { label: "Instagram fonts", href: "/fonts/instagram-fonts" },
      ],
    },
  ],
};
