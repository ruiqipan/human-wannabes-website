import { bandDescription, hazStudioUrl } from "@/data/band-info";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function WhoWeAre() {
  const [descriptionBeforeHaz, descriptionAfterHaz] = bandDescription.split("Haz Studio");

  return (
    <section
      className="hw-page-section"
      style={{
        background: "var(--bg-base)",
        borderTop: "1px solid rgba(204,17,51,0.15)",
        borderBottom: "1px solid rgba(204,17,51,0.15)",
      }}
    >
      <div className="hw-page-container grid grid-cols-1 items-start gap-4 md:gap-8 lg:grid-cols-2 lg:gap-20">
        <ScrollReveal>
          <SectionHeading
            eyebrow="The Band"
            title="Who We Are"
            subtitle="Bringing anime, game, and vocaloid music to life in Philadelphia, New York, DC, and beyond."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.12}>
          <div>
            <p
              className="text-[0.9375rem] leading-[1.7] md:text-base"
              style={{ color: "var(--text-secondary)", fontFamily: "var(--font-space-grotesk)" }}
            >
              {descriptionBeforeHaz}
              <a
                href={hazStudioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hw-link font-semibold text-[var(--accent-cream)] underline decoration-[var(--accent-red)] underline-offset-4"
              >
                Haz Studio
              </a>
              {descriptionAfterHaz}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
