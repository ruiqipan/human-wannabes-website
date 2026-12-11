"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import Image, { getImageProps } from "next/image";
import { heroBackgroundImageCandidates, socialLinks } from "@/data/band-info";
import QrDialog, { WECHAT_QR } from "@/components/ui/QrDialog";
import { DiscordIcon, InstagramIcon, WeChatIcon } from "@/components/ui/SocialIcons";

const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

const ACCENT_DOTS = [
  { x: "5%", y: "10%", s: 6 },
  { x: "92%", y: "17%", s: 4 },
  { x: "87%", y: "76%", s: 8 },
  { x: "7%", y: "83%", s: 5 },
  { x: "52%", y: "5%", s: 3 },
  { x: "95%", y: "50%", s: 4 },
];

/**
 * Hero background with art direction: phones get an optimized, resized WebP
 * (the original is a ~1.7 MB, 5.5K-wide JPEG); desktop keeps the original.
 * This costs at most two image transformations (640w and 1080w).
 */
function HeroBackground({ src }: { src: string }) {
  const {
    props: { srcSet: mobileSrcSet, ...imgProps },
  } = getImageProps({
    src,
    alt: "",
    width: 1080,
    height: 600,
    sizes: "100vw",
    fetchPriority: "high",
    loading: "eager",
  });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={src} />
      <source srcSet={mobileSrcSet} sizes="100vw" />
      <img
        {...imgProps}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
        style={{ objectPosition: "center 24%", opacity: 0.95 }}
      />
    </picture>
  );
}

export default function HeroMain() {
  const heroBackgroundImage = heroBackgroundImageCandidates[0];
  const [isWeChatOpen, setIsWeChatOpen] = useState(false);

  const pillClass =
    "hw-btn-ghost hw-press inline-flex h-11 min-w-0 items-center justify-center gap-1.5 whitespace-nowrap [&>svg]:shrink-0 border border-[rgba(245,230,200,0.35)] bg-[rgba(10,0,5,0.35)] px-1.5 text-[0.625rem] font-semibold uppercase tracking-[0.06em] min-[360px]:text-[0.6875rem] min-[360px]:tracking-[0.1em] sm:gap-2 sm:tracking-[0.16em] text-[var(--accent-cream)] backdrop-blur-sm sm:px-3 sm:text-xs";

  return (
    <section
      className="noise-bg relative flex flex-col overflow-hidden md:min-h-[78svh]"
      style={{
        background: "var(--bg-base)",
        paddingTop: "clamp(5.5rem, 9vw, 8rem)",
        paddingBottom: "clamp(1.75rem, 5vw, 4rem)",
      }}
    >
      {heroBackgroundImage && (
        <>
          <HeroBackground src={heroBackgroundImage} />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,0,5,0.35) 0%, rgba(10,0,5,0.38) 40%, rgba(10,0,5,0.72) 85%, var(--bg-base) 100%)",
            }}
          />
        </>
      )}

      {/* Ink accent dots */}
      {ACCENT_DOTS.map((d, i) => (
        <div
          key={i}
          className="hw-enter-pop absolute rounded-full pointer-events-none"
          style={{
            width: d.s,
            height: d.s,
            left: d.x,
            top: d.y,
            background: "var(--accent-red)",
            opacity: 0.5,
            ...delay(0.6 + i * 0.06),
          }}
        />
      ))}

      {/* Vertical editorial lines (desktop only: on phones they cut through the text) */}
      <div
        className="absolute left-16 top-24 bottom-24 hidden w-px pointer-events-none md:block"
        style={{ background: "var(--accent-cream)", opacity: 0.12 }}
      />
      <div
        className="absolute right-16 top-24 bottom-24 hidden w-px pointer-events-none md:block"
        style={{ background: "var(--accent-cream)", opacity: 0.07 }}
      />

      {/* Main content */}
      <div className="relative z-10 hw-page-container flex flex-1 flex-col justify-center">
        <div className="flex items-center gap-4 sm:gap-6 md:gap-9">
          <div className="hw-enter-right shrink-0" style={delay(0.08)}>
            <Image
              src="/photos/hw_full_logo_transparent.png"
              alt="Human Wannabes logo"
              width={720}
              height={720}
              className="h-auto w-[clamp(4.75rem,14vw,11rem)] object-contain"
              unoptimized
              preload
            />
          </div>

          <div className="min-w-0">
            <div className="hw-enter-right mb-3 md:mb-6" style={delay(0.04)}>
              <span
                className="mb-2.5 block whitespace-nowrap text-[0.625rem] uppercase tracking-[0.2em] min-[360px]:text-[0.6875rem] min-[360px]:tracking-[0.28em] sm:mb-3 sm:text-xs sm:tracking-[0.5em]"
                style={{ color: "var(--text-secondary)", fontFamily: "var(--font-space-grotesk)" }}
              >
                Philadelphia · Est. 2025
              </span>
              <div className="h-px w-12" style={{ background: "var(--accent-red)" }} />
            </div>

            <h1
              className="hw-enter-up mb-3 md:mb-7"
              style={{
                fontFamily: "var(--font-bebas)",
                fontSize: "clamp(2rem, 9.4vw, 7rem)",
                color: "var(--accent-cream)",
                letterSpacing: "0.01em",
                lineHeight: 0.92,
                fontWeight: 400,
                ...delay(0.14),
                ["--hw-from-y" as string]: "40px",
              }}
            >
              <span className="sm:whitespace-nowrap">Human </span>
              <span className="whitespace-nowrap">Wannabes</span>
            </h1>

            <p
              className="hw-enter-up text-[0.6875rem] uppercase leading-snug tracking-[0.14em] sm:text-sm sm:tracking-[0.3em] md:text-base"
              style={{ color: "var(--text-secondary)", fontFamily: "var(--font-space-grotesk)", ...delay(0.28) }}
            >
              Anime · Game · Vocaloid <span className="whitespace-nowrap">Cover Band</span>
            </p>
          </div>
        </div>

        {/* Calls to action: one primary, one secondary, then community links */}
        <div className="hw-enter-up mt-7 w-full sm:max-w-[30rem] md:mt-12" style={delay(0.38)}>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <Link
              href="/events"
              className="hw-btn-red hw-press inline-flex h-13 items-center justify-center border border-[var(--accent-red)] bg-[var(--accent-red)] whitespace-nowrap px-2 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] min-[360px]:text-xs min-[360px]:tracking-[0.16em] text-white sm:h-14 sm:px-6 sm:text-sm sm:tracking-widest"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Event Schedule
            </Link>
            <a
              href={socialLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="hw-btn-ghost hw-press inline-flex h-13 items-center justify-center border border-[rgba(245,230,200,0.6)] bg-[rgba(10,0,5,0.35)] whitespace-nowrap px-2 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] min-[360px]:text-xs min-[360px]:tracking-[0.16em] text-[var(--accent-cream)] backdrop-blur-sm sm:h-14 sm:px-6 sm:text-sm sm:tracking-widest"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Watch Videos
            </a>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:gap-3">
            <span
              className="text-[0.6875rem] uppercase tracking-[0.28em]"
              style={{ color: "var(--text-secondary)", fontFamily: "var(--font-space-grotesk)" }}
            >
              Join the community
            </span>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={pillClass}
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                <InstagramIcon size={16} />
                Instagram
              </a>
              <a
                href={socialLinks.discord}
                target="_blank"
                rel="noopener noreferrer"
                className={pillClass}
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                <DiscordIcon size={16} />
                Discord
              </a>
              <button
                type="button"
                onClick={() => setIsWeChatOpen(true)}
                className={pillClass}
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                <WeChatIcon size={16} />
                WeChat
              </button>
            </div>
          </div>
        </div>
      </div>

      {isWeChatOpen && <QrDialog content={WECHAT_QR} onClose={() => setIsWeChatOpen(false)} />}
    </section>
  );
}
