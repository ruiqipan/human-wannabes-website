import Link from "next/link";
import { socialLinks } from "@/data/band-info";
import { DiscordIcon, InstagramIcon, YouTubeIcon } from "@/components/ui/SocialIcons";

const siteLinks = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/video", label: "Video" },
  { href: "/music", label: "Music" },
  { href: "/photos", label: "Photos" },
  { href: "/contact", label: "Contact" },
];

const socials = [
  { href: socialLinks.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: socialLinks.youtube, label: "YouTube", Icon: YouTubeIcon },
  { href: socialLinks.discord, label: "Discord", Icon: DiscordIcon },
];

const ui = { fontFamily: "var(--font-space-grotesk)" };

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--bg-surface)",
        borderTop: "1px solid rgba(204,17,51,0.2)",
      }}
    >
      <div className="hw-page-container py-8 md:py-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-20">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <span
                className="block text-4xl font-normal leading-[0.95] tracking-wider"
                style={{ fontFamily: "var(--font-bebas)", color: "var(--text-primary)" }}
              >
                Human
                <br />
                Wannabes
              </span>
            </Link>
            <p
              className="mt-3 text-sm leading-relaxed"
              style={{ color: "var(--text-secondary)", ...ui }}
            >
              Anime · Game · Vocaloid cover band
              <br />
              based in Philadelphia, PA.
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-6">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hw-link inline-flex min-h-11 items-center gap-2 text-xs uppercase tracking-widest"
                    style={{ color: "var(--text-secondary)", ...ui }}
                  >
                    <Icon size={16} />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Nav links */}
          <nav aria-labelledby="footer-nav-heading">
            <h2
              id="footer-nav-heading"
              className="mb-1 text-xs uppercase tracking-[0.3em] md:mb-3"
              style={{ color: "var(--accent-red-bright)", ...ui }}
            >
              Navigate
            </h2>
            <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 md:grid-cols-2">
              {siteLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="hw-link flex min-h-10 items-center text-sm tracking-wide"
                    style={{ color: "var(--text-secondary)", ...ui }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t" style={{ borderColor: "rgba(204,17,51,0.15)" }}>
        <div
          className="hw-page-container flex flex-col items-center justify-between gap-1.5 pt-4 sm:flex-row"
          style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
        >
          <p className="text-[0.6875rem] uppercase tracking-widest" style={{ color: "var(--text-secondary)", ...ui }}>
            © {new Date().getFullYear()} Human Wannabes
          </p>
          <p className="text-[0.6875rem] uppercase tracking-widest" style={{ color: "var(--text-secondary)", ...ui }}>
            Built by Ricky Pan
          </p>
        </div>
      </div>
    </footer>
  );
}
