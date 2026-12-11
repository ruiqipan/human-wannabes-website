import Image from "next/image";
import type { BandEvent } from "@/data/events";
import { formatDate } from "@/lib/utils";

const DEFAULT_POSTER = "/photos/hw.png";

interface Props {
  event: BandEvent;
  /** Where the card links. Omit for a non-interactive card (e.g. past events). */
  href?: string;
  /**
   * "poster": tall poster card at every size.
   * "compact": a thumbnail row on phones, the poster card from `sm` up. Used
   *   for past events so the archive doesn't become an endless scroll.
   */
  variant?: "poster" | "compact";
  className?: string;
  /** Load the poster eagerly (first card above the fold). */
  eager?: boolean;
}

export default function EventCard({ event, href, variant = "poster", className = "", eager }: Props) {
  const compact = variant === "compact";
  const isExternal = !!href && /^https?:\/\//.test(href);
  const isLongTitle = event.title.length > 52;

  const body = (
    <>
      <div
        className={
          compact
            ? "relative aspect-[3/4] w-20 shrink-0 overflow-hidden sm:w-auto"
            : "relative aspect-[3/4] overflow-hidden"
        }
        style={{ background: "var(--bg-elevated)" }}
      >
        {event.comingSoon ? (
          <div
            className="absolute inset-0 flex items-center justify-center text-center text-[0.6875rem] uppercase tracking-[0.3em]"
            style={{ color: "var(--text-secondary)", fontFamily: "var(--font-space-grotesk)" }}
          >
            Coming Soon
          </div>
        ) : (
          <Image
            src={event.posterUrl ?? DEFAULT_POSTER}
            alt={`${event.title} poster`}
            fill
            loading={eager ? "eager" : "lazy"}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            sizes={
              compact
                ? "(max-width: 639px) 80px, (max-width: 1024px) 50vw, 33vw"
                : "(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
            }
          />
        )}
      </div>

      <div
        className={
          compact
            ? "flex min-w-0 flex-1 flex-col justify-center gap-1 border-l px-3.5 py-2.5 sm:flex-none sm:justify-start sm:border-l-0 sm:border-t sm:px-5 sm:pt-4 sm:pb-5"
            : "flex flex-1 flex-col gap-1 border-t px-4 pt-3 pb-4 sm:px-5 sm:pt-4 sm:pb-5"
        }
        style={{ borderColor: "rgba(204,17,51,0.2)", background: "var(--bg-surface)" }}
      >
        <p
          className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] sm:text-xs"
          style={{ color: "var(--accent-red-bright)", fontFamily: "var(--font-space-grotesk)" }}
        >
          <time dateTime={event.date}>{formatDate(event.date)}</time>
          {event.time ? ` · ${event.time}` : ""}
        </p>
        <h3
          className="font-normal"
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: compact
              ? "1.3rem"
              : isLongTitle
                ? "clamp(1.3rem, 3vw, 1.62rem)"
                : "clamp(1.5rem, 3.5vw, 1.9rem)",
            lineHeight: 1.08,
            color: "var(--text-primary)",
          }}
        >
          {event.title}
        </h3>
        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <p
            className="text-xs tracking-wide"
            style={{ color: "var(--text-secondary)", fontFamily: "var(--font-space-grotesk)" }}
          >
            {event.venue !== "TBA" ? event.venue : "Venue TBA"}
          </p>
          <span
            className="rounded-full px-2.5 py-0.5 text-[0.6875rem] uppercase tracking-[0.08em]"
            style={{
              color: "var(--accent-red-bright)",
              border: "1px solid rgba(204,17,51,0.4)",
              background: "rgba(204,17,51,0.07)",
              fontFamily: "var(--font-space-grotesk)",
            }}
          >
            {event.city}
          </span>
        </div>
      </div>
    </>
  );

  const base = `group hw-card flex overflow-hidden border ${compact ? "flex-row sm:flex-col" : "flex-col"} ${className}`;
  const style = { borderColor: "rgba(204,17,51,0.18)" };

  if (!href) {
    return (
      <article className={base} style={style}>
        {body}
      </article>
    );
  }

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`${base} hw-press transition-shadow duration-300 hover:shadow-[0_8px_32px_rgba(0,0,0,0.45)]`}
      style={style}
    >
      {body}
    </a>
  );
}
