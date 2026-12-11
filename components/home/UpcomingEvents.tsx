import Link from "next/link";
import { events } from "@/data/events";
import { isPast, parseLocalDate } from "@/lib/utils";
import EventCard from "@/components/events/EventCard";

export default function UpcomingEvents() {
  const upcoming = events
    .filter((e) => !isPast(e.date))
    .sort((a, b) => parseLocalDate(a.date).getTime() - parseLocalDate(b.date).getTime());

  if (upcoming.length === 0) return null;

  // With more than 3 upcoming events, show a horizontally scrollable row
  // (3 cards visible on desktop, 2 on tablet, ~1 on mobile) instead of a grid.
  // On phones a single tall poster per row is a lot of scrolling, so from two
  // events up we always use the swipeable row there.
  const scrollable = upcoming.length > 3;
  const swipeOnMobile = upcoming.length > 1;

  const rowClass =
    "hw-events-scroller hw-bleed-x flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 sm:gap-6";
  const listClass = scrollable
    ? rowClass
    : swipeOnMobile
      ? `${rowClass} sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 md:grid-cols-3`
      : "grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 md:grid-cols-3";
  const itemClass = scrollable
    ? "shrink-0 snap-start w-[80%] sm:w-[calc((100%-1.5rem)/2)] md:w-[calc((100%-3rem)/3)]"
    : swipeOnMobile
      ? "shrink-0 snap-start w-[80%] sm:w-auto"
      : "";

  return (
    <section
      aria-labelledby="upcoming-events-heading"
      style={{ background: "var(--bg-base)", paddingBlock: "clamp(1.75rem, 4vw, 3rem)" }}
    >
      <div className="hw-page-container">
        <div className="mb-4 flex items-end justify-between gap-4 md:mb-6">
          <div>
            <h2
              id="upcoming-events-heading"
              className="mb-3 text-xs uppercase tracking-[0.4em]"
              style={{ color: "var(--accent-red-bright)", fontFamily: "var(--font-space-grotesk)" }}
            >
              Upcoming Events
            </h2>
            <div className="h-px w-12" style={{ background: "var(--accent-red)" }} />
          </div>
          {(scrollable || swipeOnMobile) && (
            <p
              className={`hw-scroll-hint text-[0.6875rem] uppercase tracking-[0.25em] ${scrollable ? "" : "sm:hidden"}`}
              style={{ color: "var(--text-secondary)", fontFamily: "var(--font-space-grotesk)" }}
              aria-hidden="true"
            >
              <span className="hidden sm:inline">Scroll for more</span>
              <span className="sm:hidden">Swipe</span>{" "}
              <span className="hw-scroll-hint-arrow">→</span>
            </p>
          )}
        </div>

        <ul className={listClass}>
          {upcoming.map((event, i) => (
            <li key={event.id} className={`flex ${itemClass}`}>
              <EventCard
                event={event}
                href={event.ticketUrl ?? event.detailsUrl ?? "/events"}
                eager={i === 0}
                className="w-full"
              />
            </li>
          ))}
        </ul>

        <div className="mt-2 flex justify-end">
          <Link
            href="/events"
            className="hw-view-all inline-flex min-h-11 items-center text-xs uppercase tracking-[0.25em]"
            style={{ color: "var(--text-secondary)", fontFamily: "var(--font-space-grotesk)" }}
          >
            All Events →
          </Link>
        </div>
      </div>
    </section>
  );
}
