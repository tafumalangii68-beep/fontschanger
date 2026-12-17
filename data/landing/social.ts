import type { LandingSection } from "@/data/landing/types";

const LIMITS =
  "Styled letters are Unicode characters, so they can be hard for screen readers and are not matched by search. Use them for a short line, like a name or heading, and keep important details in plain text.";

export const SOCIAL_SECTION: LandingSection = {
  id: "social",
  basePath: "/social-media",
  name: "Social Media Fonts",
  hubTitle: "Fonts for Social Media",
  hubMetaTitle: "Social Media Fonts: WhatsApp, Facebook, YouTube, X and More",
  hubDescription:
    "Stylish fonts for WhatsApp, Facebook, YouTube, X, Snapchat, Telegram and LinkedIn. Learn each app's built-in formatting and copy fancy text that works.",
  hubIntro: "Every app handles text differently. Pick yours to see its built-in formatting, and copy stylish text that works where formatting does not.",
  hubSections: [
    {
      heading: "Built-in formatting vs fancy text",
      paragraphs: [
        "Some apps, like WhatsApp and Telegram, have their own bold and italic formatting for messages. Others, like Facebook posts and LinkedIn, have none. Fancy text fills that gap: the letters themselves are styled Unicode characters, so the look survives copy and paste in almost any app.",
        LIMITS,
      ],
    },
  ],
  pages: [
    {
      slug: "whatsapp",
      name: "WhatsApp Fonts",
      metaTitle: "WhatsApp Fonts: Stylish Text Generator to Copy and Paste",
      metaDescription:
        "Free WhatsApp font generator: copy stylish fonts for chats, your name, About and status, plus WhatsApp's own bold, italic, strikethrough and monospace codes.",
      h1: "WhatsApp Font Generator: Stylish Text for Chats and Profile",
      intro:
        "Type your text and copy it in cursive, bold, small caps and many other WhatsApp fonts. Paste it into chats, your name, your About line or a status.",
      tool: { type: "generator", sample: "Good morning", collection: "social" },
      sections: [
        {
          heading: "Two ways to change your font in WhatsApp",
          paragraphs: [
            "WhatsApp has no font menu for chats, but there are two ways to make your text look different:",
          ],
          list: [
            "WhatsApp's own formatting codes, like *bold* and _italic_. They are quick, but only work in chat messages.",
            "Stylish fonts from the generator above, like 𝓒𝓾𝓻𝓼𝓲𝓿𝓮 or ꜱᴍᴀʟʟ ᴄᴀᴘꜱ. They work in chats and also in your name, About and status.",
          ],
        },
        {
          heading: "WhatsApp's built-in formatting codes",
          paragraphs: ["WhatsApp formats a message when you type these marks around your words. It only works in chats, not in your name or About."],
          list: [
            "*bold* gives bold text.",
            "_italic_ gives italic text.",
            "~strikethrough~ draws a line through text.",
            "```monospace``` (three backticks on each side) gives a typewriter look.",
            "`inline code` (one backtick on each side) highlights a word.",
            "Start a line with * or - for a bullet list, 1. for a numbered list, or > for a quote.",
          ],
        },
        {
          heading: "Best WhatsApp fonts for chats and profiles",
          paragraphs: [],
          list: [
            "Cursive: soft and stylish for your name and greetings, like 𝒢𝑜𝑜𝒹 𝓂𝑜𝓇𝓃𝒾𝓃𝑔.",
            "Bold sans: strong and easy to read on small screens.",
            "Small caps: neat and calm for your About line.",
            "Underline: WhatsApp has no underline code, so copy u̲n̲d̲e̲r̲l̲i̲n̲e̲d̲ text from our underline generator.",
            "Bubble letters: playful for birthday wishes and fun chats.",
          ],
        },
        {
          heading: "Stylish WhatsApp name and About",
          id: "name-and-about",
          paragraphs: [
            "Open WhatsApp, tap Settings (or You), then tap your name or About. Paste a style from the generator and save. Your name can be up to 25 characters and your About up to 139, and some styled letters count as two.",
            "Keep your name easy to recognise. Friends who have saved your number see their own contact name for you, but people who have not saved you see the name you set.",
          ],
        },
        {
          heading: "Fonts in WhatsApp status",
          paragraphs: [
            "For a text status, WhatsApp has its own fonts: tap the T button while writing to switch between them. To use a style that WhatsApp does not offer, copy it from the generator and paste it into the status text instead.",
            LIMITS,
          ],
        },
      ],
      faqs: [
        { question: "How do I change the font in WhatsApp?", answer: "For one message, use formatting codes like *bold* or _italic_. For any other style, copy it from the WhatsApp font generator on this page and paste it into your chat, name, About or status." },
        { question: "Why don't the * and _ symbols work in my WhatsApp name?", answer: "That formatting only works in chat messages. For your name or about, paste styled Unicode text instead." },
        { question: "Can I underline text in WhatsApp?", answer: "WhatsApp has no underline code. Copy underlined text from our underline text generator and paste it into your chat." },
        { question: "Can I change the text colour in WhatsApp?", answer: "No. WhatsApp chats have no text colour option, and copied text keeps the chat's normal colour. Coloured emoji are the only way to add colour." },
        { question: "Can the other person see my fancy text?", answer: "Yes, as long as their phone has a font for those characters. Bold, italic and cursive styles are the most widely supported." },
      ],
      related: ["tiktok", "snapchat-telegram", "facebook", "linkedin"],
      seeAlso: [
        { label: "Bold text generator", href: "/fonts/bold-text" },
        { label: "Italic text generator", href: "/fonts/italic-text" },
        { label: "Underline text for WhatsApp", href: "/fonts/underline-text" },
        { label: "How to format text in WhatsApp", href: "/blog/how-to-format-text-in-whatsapp" },
      ],
    },
    {
      slug: "facebook",
      name: "Facebook Fonts & Bio",
      metaTitle: "Facebook Font Generator: FB Fonts and Stylish Text to Copy",
      metaDescription: "Free Facebook font generator: type once and copy stylish FB fonts (bold, cursive, small caps and more) for posts, comments and your bio. No app needed.",
      h1: "Facebook Font Generator (FB Fonts)",
      intro: "Facebook has no bold or italic button for normal posts. Copy styled text for posts, comments and your bio instead.",
      tool: { type: "generator", sample: "Weekend vibes", collection: "social" },
      sections: [
        {
          heading: "Where fancy text works on Facebook",
          paragraphs: [
            "Posts, comments, your intro (bio) and Page descriptions accept Unicode characters, so styled text keeps its look there.",
            "Profile names follow Facebook's name rules, which do not allow symbols or unusual characters. Keep your name plain and use styled text in your intro instead.",
          ],
        },
        {
          heading: "How to change your font on Facebook",
          paragraphs: ["Facebook has no font menu, but you can paste styled text in a few seconds:"],
          list: [
            "Type your text in the Facebook font generator above.",
            "Tap copy on the style you like.",
            "Open Facebook, start a post, comment or edit your intro (bio), then paste.",
            "Check the preview and post.",
          ],
        },
        {
          heading: "Best FB font styles",
          paragraphs: [],
          list: [
            "Bold: makes a heading or key line stand out in a long post.",
            "Cursive: soft and stylish for bios and greetings.",
            "Small caps: neat and easy to read for a whole intro line.",
            "Strikethrough: for jokes, sale prices or “before and after” lines.",
            "Old English: dramatic, best for one or two words.",
          ],
        },
        { heading: "Use it in moderation", paragraphs: [LIMITS] },
      ],
      faqs: [
        { question: "How do I get different fonts on Facebook?", answer: "Type your text in the generator on this page, copy a style and paste it into your post, comment or bio. Facebook shows it because the styled letters are ordinary Unicode characters." },
        { question: "Can I change the font Facebook uses for the whole app?", answer: "No. The app always uses its own font for menus and buttons. You can only paste styled characters into the text you write." },
        { question: "Can I make my Facebook name bold or cursive?", answer: "Facebook's name rules do not allow unusual characters in profile names, so a styled name will usually be rejected. Use it in your intro instead." },
        { question: "Does fancy text affect my post reach?", answer: "Facebook does not publish a rule about it, but styled words are not matched by search, so people may not find your post by those words." },
      ],
      related: ["whatsapp", "youtube", "twitter-x"],
      seeAlso: [
        { label: "Bio generator", href: "/#bio-generator" },
        { label: "Fancy text for YouTube", href: "/blog/fancy-text-for-youtube" },
      ],
    },
    {
      slug: "youtube",
      name: "YouTube Channel Fonts",
      metaTitle: "YouTube Fonts: Stylish Text for Channel Names and Comments",
      metaDescription: "Make stylish text for your YouTube channel description and comments. Learn YouTube's own bold and italic formatting for comments.",
      h1: "YouTube Channel Fonts and Comment Styles",
      intro: "Style your YouTube comments with built-in formatting, or copy fancy text for your channel description.",
      tool: { type: "generator", sample: "New video every Friday", collection: "social" },
      sections: [
        {
          heading: "Formatting in YouTube comments",
          paragraphs: ["YouTube comments support simple formatting:"],
          list: ["*bold* for bold", "_italic_ for italic", "-strikethrough- for crossed-out text"],
        },
        {
          heading: "Fancy text for your channel",
          paragraphs: [
            "Your channel description and video descriptions accept Unicode characters, so a styled heading or tagline keeps its look. Channel names are reviewed more strictly, so test a styled name before relying on it.",
            LIMITS,
          ],
        },
      ],
      faqs: [
        { question: "Will a fancy channel name hurt search?", answer: "People usually search with normal letters, which do not match styled characters. Keep your channel name searchable and style your description instead." },
        { question: "Can I use fancy text in video titles?", answer: "Titles accept many Unicode characters, but styled words are harder to find in search. Use them sparingly." },
      ],
      related: ["twitter-x", "facebook", "whatsapp", "tiktok"],
      seeAlso: [{ label: "Fancy text for YouTube", href: "/blog/fancy-text-for-youtube" }],
    },
    {
      slug: "twitter-x",
      name: "Twitter (X) Fonts",
      metaTitle: "Twitter (X) Fonts: Bold and Stylish Text for Posts and Bio",
      metaDescription: "Copy bold, italic and stylish fonts for X (Twitter) posts, display names and bios. Tips to keep your posts readable and searchable.",
      h1: "Twitter (X) Fonts for Posts and Bio",
      intro: "Standard X posts have no bold button. Copy styled text for your bio, display name or one line of a post.",
      tool: { type: "generator", sample: "Big news today", collection: "social" },
      sections: [
        {
          heading: "Where styled text works on X",
          paragraphs: [
            "Your display name, bio and posts accept Unicode characters, so bold or cursive styles keep their look. Your @handle only allows letters, numbers and underscores, so it cannot be styled.",
            "Styled characters may count as two characters toward the post limit, because many of them need extra storage.",
          ],
        },
        { heading: "Keep it readable", paragraphs: [LIMITS] },
      ],
      faqs: [
        { question: "Can I style my @handle?", answer: "No. Handles only accept letters, numbers and underscores. Style your display name instead." },
        { question: "Why did my post hit the limit sooner?", answer: "Many styled letters take more storage than normal letters, so they can count as two characters." },
      ],
      related: ["youtube", "linkedin", "facebook", "discord"],
      seeAlso: [{ label: "Fancy text for YouTube", href: "/blog/fancy-text-for-youtube" }],
    },
    {
      slug: "snapchat-telegram",
      name: "Snapchat & Telegram Fonts",
      metaTitle: "Snapchat and Telegram Fonts: Stylish Names and Text",
      metaDescription: "Stylish fonts for Snapchat display names and Telegram names, bios and messages. Learn Telegram's built-in formatting and copy fancy text.",
      h1: "Snapchat and Telegram Fonts",
      intro: "Style your Snapchat display name or your Telegram name and bio. Telegram also has its own formatting for messages.",
      tool: { type: "generator", sample: "Stay wild", collection: "social" },
      sections: [
        {
          heading: "Snapchat",
          paragraphs: [
            "Your Snapchat display name accepts emoji and many Unicode characters, so styled letters often work there. Your username is fixed to basic letters, numbers and a few punctuation marks, so it cannot be styled.",
          ],
        },
        {
          heading: "Telegram",
          paragraphs: [
            "In Telegram chats you can select text and choose Format (or right-click on desktop) to make it bold, italic, underlined, crossed out or monospace. Your name and bio accept styled Unicode text from the generator.",
            LIMITS,
          ],
        },
      ],
      faqs: [
        { question: "Why can't I style my Snapchat username?", answer: "Usernames only allow basic characters. Use styled text in your display name, which is what friends see." },
        { question: "How do I make bold text in Telegram?", answer: "Select the text in the message box, open the formatting menu and choose Bold. No copy and paste needed." },
      ],
      related: ["whatsapp", "twitter-x", "facebook", "tiktok"],
    },
    {
      slug: "linkedin",
      name: "LinkedIn Bold & Italic Text",
      metaTitle: "LinkedIn Bold and Italic Text Generator for Posts",
      metaDescription: "LinkedIn posts have no bold button. Copy bold and italic text for your posts and headline, and learn the accessibility trade-offs first.",
      h1: "LinkedIn Bold and Italic Text",
      intro: "LinkedIn posts have no bold or italic formatting. Copy styled text for a headline or one key line, and keep the rest plain.",
      tool: { type: "generator", sample: "Key takeaway", filter: "bold" },
      sections: [
        {
          heading: "Using bold text on LinkedIn",
          paragraphs: [
            "Paste bold or italic Unicode text into a post, comment or your headline to highlight one line, such as a heading or key result.",
            "Recruiters and LinkedIn search look for normal words. Styled words are not matched, so never style your job title, skills or company names.",
          ],
        },
        { heading: "Accessibility", paragraphs: [LIMITS] },
      ],
      faqs: [
        { question: "Is bold text allowed on LinkedIn?", answer: "Yes, Unicode characters are allowed. Use them sparingly so your post stays readable and searchable." },
        { question: "Why does my bold text look different on another device?", answer: "Each device draws the characters with its own fonts, so the exact look can vary slightly." },
      ],
      related: ["twitter-x", "facebook", "whatsapp"],
      seeAlso: [
        { label: "Bold text generator", href: "/fonts/bold-text" },
        { label: "Italic text generator", href: "/fonts/italic-text" },
      ],
    },
    {
      slug: "tiktok",
      name: "TikTok Fonts",
      metaTitle: "TikTok Fonts: Copy and Paste Fonts for Your Bio and Name",
      metaDescription:
        "Free TikTok font generator: type once and copy stylish fonts for your TikTok bio, name, comments and captions. Cursive, bold, aesthetic and more.",
      h1: "TikTok Font Generator",
      intro:
        "TikTok has no font option for your bio or name. Type below, copy a style and paste it into your profile, captions or comments.",
      tool: { type: "generator", sample: "follow for more", collection: "social" },
      sections: [
        {
          heading: "Where fancy fonts work on TikTok",
          paragraphs: ["Styled letters are ordinary Unicode text, so TikTok shows them in most places you can type:"],
          list: [
            "Bio: the best place for a styled line. TikTok bios are limited to 80 characters.",
            "Name: the bold name on your profile. This is not your @username.",
            "Captions and comments: style one short hook line and keep the rest plain.",
          ],
        },
        {
          heading: "TikTok video text vs pasted fonts",
          paragraphs: [
            "When you add text on top of a video, TikTok offers its own fonts such as Classic, Typewriter and Neon. Those only exist inside the video editor. For your bio, name, captions and comments, paste styled text from this generator instead.",
          ],
        },
        {
          heading: "How to change your TikTok bio font",
          paragraphs: [],
          list: [
            "Type your bio line in the generator above and copy a style.",
            "In TikTok, open Profile and tap Edit profile.",
            "Tap Bio (or Name), paste, and save.",
          ],
        },
        {
          heading: "Tips for TikTok profiles",
          paragraphs: [],
          list: [
            "Styled letters and emoji can count as two characters, so a styled bio fills the 80 character limit faster. Check it with the character counter.",
            "Keep your @username plain: it only accepts letters, numbers, underscores and periods.",
            "Write hashtags in plain letters, or they will not link to the normal tag.",
            LIMITS,
          ],
        },
      ],
      faqs: [
        { question: "Can I change the font of my TikTok username?", answer: "No. The @username only accepts plain letters, numbers, underscores and periods. You can style your Name and bio instead." },
        { question: "Why does my TikTok bio say it is too long?", answer: "Some styled letters and emoji count as two characters. Shorten the styled part or keep some words plain." },
        { question: "Will fancy fonts show on every phone?", answer: "Most styles do. A few rare styles can show as boxes on older phones, so the bold, italic and cursive styles are the safest." },
      ],
      related: ["whatsapp", "snapchat-telegram", "youtube"],
      seeAlso: [
        { label: "Character counter", href: "/text-tools/character-counter" },
        { label: "Why styled names use more characters", href: "/blog/why-styled-names-use-more-characters" },
        { label: "Aesthetic fonts for names, bios and captions", href: "/blog/aesthetic-fonts-for-names-bios-captions" },
      ],
    },
    {
      slug: "discord",
      name: "Discord Fonts",
      metaTitle: "Discord Fonts: Stylish Text for Names, Bios and Messages",
      metaDescription:
        "Copy stylish Discord fonts for your display name, server nickname and About Me, and learn Discord's own bold, italic, underline and heading formatting.",
      h1: "Discord Font Generator",
      intro:
        "Make your Discord name and About Me stand out with fancy text, and use Discord's built-in formatting for messages.",
      tool: { type: "generator", sample: "gg everyone", collection: "gaming" },
      sections: [
        {
          heading: "Where fancy text works on Discord",
          paragraphs: [],
          list: [
            "Display name: the name people see in chats. It accepts styled letters and symbols.",
            "Server nickname: a different name for each server, also styleable.",
            "About Me: your profile bio, a good place for a styled line.",
            "Messages and channel topics: styled text works, but built-in formatting is easier to read.",
          ],
        },
        {
          heading: "Discord's built-in text formatting",
          paragraphs: ["In messages you can format text without copying anything. Type the marks around your words:"],
          list: [
            "**bold** for bold",
            "*italic* for italic",
            "__underline__ for underline",
            "~~strikethrough~~ for crossed-out text",
            "`code` for monospace text",
            "||spoiler|| to hide text until clicked",
            "# Heading at the start of a line for big text, and -# for small grey text",
            "> at the start of a line for a quote",
          ],
        },
        {
          heading: "Username vs display name",
          paragraphs: [
            "Your Discord username is plain: lowercase letters, numbers, underscores and periods. Your display name and server nicknames are where fancy fonts go.",
            "Some servers have rules about names that are hard to read or mention, so keep at least part of your name in plain letters.",
          ],
        },
      ],
      faqs: [
        { question: "How do I change my font on Discord?", answer: "Discord has no font menu. Copy styled text from this page and paste it into your display name, nickname or About Me. In messages, use Discord's formatting marks like **bold**." },
        { question: "Why can't people mention my fancy name?", answer: "Styled letters are different characters from normal ones, so typing @ and your name in plain letters may not find you. Mentions still work by picking you from the member list." },
        { question: "How do I make big text on Discord?", answer: "Start a message line with # and a space for a big heading, ## for a smaller one, or ### for smaller still." },
      ],
      related: ["twitter-x", "youtube", "tiktok"],
      seeAlso: [
        { label: "Cool fonts for gaming names", href: "/blog/cool-fonts-for-gaming-names" },
        { label: "How to create unique gamer tags", href: "/blog/how-to-create-unique-gamer-tags" },
        { label: "Gaming names", href: "/gaming-names" },
      ],
    },
  ],
};
