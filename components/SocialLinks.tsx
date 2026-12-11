import { siteConfig } from "@/lib/site-config";

type Network = keyof typeof siteConfig.social;

/** Brand marks as 24×24 SVG paths (Simple Icons, CC0). Instagram is drawn with strokes. */
const NETWORKS: { id: Network; name: string; icon: React.ReactNode }[] = [
  {
    id: "facebook",
    name: "Facebook",
    icon: (
      <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
    ),
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2.2">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.4" />
        <circle cx="17.6" cy="6.4" r="0.6" fill="currentColor" stroke="none" />
      </g>
    ),
  },
  {
    id: "pinterest",
    name: "Pinterest",
    icon: (
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
    ),
  },
  {
    id: "x",
    name: "X (Twitter)",
    icon: (
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    ),
  },
  {
    id: "youtube",
    name: "YouTube",
    icon: (
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    ),
  },
  {
    id: "tiktok",
    name: "TikTok",
    icon: (
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    ),
  },
];

/** Grey circle. The gradient sits in a ::before layer so it can fade in and out smoothly. */
const tile =
  "relative isolate grid size-9 shrink-0 place-items-center rounded-full bg-[#E5E7EB] text-[#6B7280] outline-4 outline-solid outline-transparent transition-[color,outline-color,transform] duration-250 ease-out lg:size-8 xl:size-9 before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-linear-to-br before:from-[#7C3AED] before:to-[#C026D3] before:opacity-0 before:transition-opacity before:duration-250";

/**
 * Hover, keyboard focus and tap (active) all show the same purple state.
 * The `!` focus rules override the site-wide :focus-visible ring for these buttons only.
 */
const active =
  "hover:scale-108 hover:text-white hover:outline-[#0a0614] hover:before:opacity-100 focus-visible:scale-108 focus-visible:text-white focus-visible:rounded-full! focus-visible:outline-4! focus-visible:outline-solid! focus-visible:outline-[#0a0614]! focus-visible:outline-offset-0! focus-visible:before:opacity-100 active:scale-108 active:text-white active:outline-[#0a0614] active:before:opacity-100 motion-reduce:transition-none motion-reduce:hover:scale-100";

/**
 * "Follow Us" row for the footer. URLs come from siteConfig.social; a network without a URL
 * is shown dimmed and is not a link, so no placeholder address ever goes live.
 */
export default function SocialLinks() {
  return (
    <div className="mt-5">
      <p className="text-sm font-semibold text-white">Follow Us</p>
      <ul className="mt-2.5 flex flex-wrap gap-2">
        {NETWORKS.map(({ id, name, icon }) => {
          const url = siteConfig.social[id];
          const svg = (
            <svg viewBox="0 0 24 24" fill="currentColor" className="relative size-[1.05rem]" aria-hidden="true">
              {icon}
            </svg>
          );
          return (
            <li key={id}>
              {url ? (
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label={`Fonts Changer on ${name}`}
                  title={name}
                  className={`${tile} ${active} [-webkit-tap-highlight-color:transparent]`}
                >
                  {svg}
                </a>
              ) : (
                <span
                  role="img"
                  aria-label={`${name} (coming soon)`}
                  title={`${name}: coming soon`}
                  className={`${tile} cursor-not-allowed opacity-55`}
                >
                  {svg}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
