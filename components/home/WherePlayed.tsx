import { conventions } from "@/data/band-info";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function WherePlayed() {
  return (
    <section
      className="hw-page-section"
      style={{
        background: "var(--bg-surface)",
        borderBottom: "1px solid rgba(204,17,51,0.15)",
      }}
    >
      <div className="hw-page-container">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Appearances"
            title="Where We've Played"
            subtitle="Invited and hired to perform at conventions, festivals, and special events."
          />
        </ScrollReveal>

        <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4 md:mt-10 lg:grid-cols-3 lg:gap-5">
          {conventions.map((name, i) => (
            <ScrollReveal key={name} delay={i * 0.05} className="h-full">
              <div
                className="flex h-full items-center gap-4 px-4 py-3.5 md:px-6 md:py-5"
                style={{
                  border: "1px solid rgba(204,17,51,0.2)",
                  background: "rgba(31, 0, 13, 0.45)",
                }}
              >
                <div className="w-1 h-7 flex-shrink-0" style={{ background: "var(--accent-red)" }} />
                <span
                  className="font-normal leading-tight"
                  style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: "1.35rem",
                    color: "var(--text-primary)",
                    letterSpacing: "0.03em",
                  }}
                >
                  {name}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.12}>
          <p
            className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed md:mt-6 md:text-base"
            style={{
              color: "var(--text-secondary)",
              fontFamily: "var(--font-space-grotesk)",
            }}
          >
            ... and{" "}
            <Link
              href="/events"
              className="hw-link underline decoration-[var(--accent-red)] underline-offset-4"
            >
              much more
            </Link>
            .
          </p>
        </ScrollReveal>

      </div>
    </section>
  );
}
