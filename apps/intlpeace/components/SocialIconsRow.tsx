import { ipdiProfile } from "@/data/organization";

export default function SocialIconsRow({
  variant = "dark",
  showLabels = false,
}: {
  variant?: "dark" | "light";
  showLabels?: boolean;
}) {
  const { socials } = ipdiProfile.contact;

  const platforms = [
    {
      name: "Instagram",
      handle: socials.instagram,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      handle: socials.facebook,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      handle: socials.youtube,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
        </svg>
      ),
    },
    {
      name: "X (Twitter)",
      handle: socials.twitter,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];

  const baseClass =
    variant === "dark"
      ? "bg-white/10 hover:bg-gold-500 text-ivory-100 hover:text-forest-950 border border-white/15 hover:border-gold-400"
      : "bg-ivory-100 hover:bg-forest-900 text-forest-900 hover:text-gold-300 border border-ivory-300 hover:border-forest-900";

  return (
    <div className="flex flex-wrap items-center gap-2.5" aria-label="IPDI social media channels">
      {platforms.map((platform) => (
        <span
          key={platform.name}
          role="img"
          title={`${platform.name}: ${platform.handle} (link coming soon)`}
          aria-label={`${platform.name}: ${platform.handle}`}
          className={`inline-flex items-center justify-center gap-2 rounded-full transition-colors cursor-default ${
            showLabels ? "px-3.5 py-2 text-xs font-semibold" : "w-9 h-9"
          } ${baseClass}`}
        >
          {platform.icon}
          {showLabels && <span>{platform.name}</span>}
        </span>
      ))}
    </div>
  );
}
