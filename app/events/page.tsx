import { events } from "@/data/events";
import { isPast, parseLocalDate } from "@/lib/utils";
import EventCard from "@/components/events/EventCard";
import PageHero from "@/components/layout/PageHero";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Events" };

export default function EventsPage() {
  const upcoming = events
    .filter((e) => !isPast(e.date))
    .sort((a, b) => parseLocalDate(a.date).getTime() - parseLocalDate(b.date).getTime());

  const past = events
    .filter((e) => isPast(e.date))
    .sort((a, b) => parseLocalDate(b.date).getTime() - parseLocalDate(a.date).getTime());

  return (
    <div className="hw-page">
      <PageHero
        eyebrow="Schedule"
        title="Events"
        subtitle="Regular shows, festivals, and conventions across Philadelphia and beyond."
      />

      <div className="hw-page-container hw-page-section">
        {upcoming.length > 0 && (
          <section>
            <h2
              className="mb-4 text-xs uppercase tracking-[0.4em] md:mb-6"
              style={{ color: "var(--accent-red-bright)", fontFamily: "var(--font-space-grotesk)" }}
            >
              Upcoming <span style={{ color: "var(--text-secondary)" }}>({upcoming.length})</span>
            </h2>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {upcoming.map((event, i) => (
                <li key={event.id} className="flex">
                  <EventCard
                    event={event}
                    href={event.ticketUrl ?? event.detailsUrl}
                    eager={i === 0}
                    className="w-full"
                  />
                </li>
              ))}
            </ul>
          </section>
        )}

        {upcoming.length > 0 && past.length > 0 && (
          <div aria-hidden style={{ height: "clamp(36px, 6vw, 88px)" }} />
        )}

        {past.length > 0 && (
          <section>
            <h2
              className="mb-4 text-xs uppercase tracking-[0.4em] md:mb-6"
              style={{ color: "var(--text-secondary)", fontFamily: "var(--font-space-grotesk)" }}
            >
              Past Events ({past.length})
            </h2>
            <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {past.map((event) => (
                <li key={event.id} className="flex">
                  <EventCard event={event} variant="compact" className="w-full" />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
