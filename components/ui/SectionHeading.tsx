interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  /** Heading level: page heroes render the page's single h1. */
  as?: "h1" | "h2";
}

export default function SectionHeading({ eyebrow, title, subtitle, center, as: Heading = "h2" }: Props) {
  const align = center ? "text-center" : "";
  const autoMargin = center ? "mx-auto" : "";

  return (
    <div className={align}>
      {eyebrow && (
        <p
          className="mb-3 text-xs uppercase tracking-[0.4em] md:mb-4"
          style={{ color: "var(--accent-red-bright)", fontFamily: "var(--font-space-grotesk)" }}
        >
          {eyebrow}
        </p>
      )}
      <div
        className={`mb-4 h-px w-12 md:mb-6 ${autoMargin}`}
        style={{ background: "var(--accent-red)" }}
      />
      <Heading
        className="font-normal"
        style={{
          fontFamily: "var(--font-bebas)",
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
          color: "var(--text-primary)",
          letterSpacing: "0.02em",
          lineHeight: 0.95,
        }}
      >
        {title}
      </Heading>
      {subtitle && (
        <p
          className={`mt-3 max-w-2xl text-[0.9375rem] leading-relaxed md:mt-5 md:text-base ${autoMargin}`}
          style={{
            color: "var(--text-secondary)",
            fontFamily: "var(--font-space-grotesk)",
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
