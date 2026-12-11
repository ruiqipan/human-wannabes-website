import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";
import WeChatContactButton from "@/components/contact/WeChatContactButton";
import { socialLinks } from "@/data/band-info";
import { DiscordIcon, WeChatIcon } from "@/components/ui/SocialIcons";

export const metadata: Metadata = { title: "Contact" };

const ACTION_BUTTON =
  "hw-press inline-flex h-12 items-center justify-center gap-2 px-6 text-xs font-semibold uppercase tracking-[0.18em]";

const contactSections = [
  {
    eyebrow: "Bookings",
    title: "Organizers...",
    body: (
      <>
        We&apos;d love to play at your event with reasonable audio support, stage equipment,
        audience draw, and revenue sharing. We deliver a professional-grade full set that is
        sure to hype up any community of anime lovers.
      </>
    ),
  },
  {
    eyebrow: "Community",
    title: "Audience...",
    body: (
      <>
        We&apos;d love to have you in our community wherever you live! Join our{" "}
        <a
          href={socialLinks.discord}
          target="_blank"
          rel="noopener noreferrer"
          className="hw-link underline decoration-[var(--accent-red)] underline-offset-4"
        >
          Discord server
        </a>{" "}
        or add our leader on <WeChatContactButton />.
      </>
    ),
  },
  {
    eyebrow: "Collaboration",
    title: "Musicians...",
    body: (
      <>
        We welcome collaboration with talented musicians that can commute to Philadelphia.
        Human Wannabes periodically have openings for semi-professional level anime lover
        musicians, while our community has a record of fostering bands of all levels.
      </>
    ),
  },
];

export default function ContactPage() {
  return (
    <div className="hw-page">
      <PageHero
        eyebrow="Get in Touch"
        title="Contact"
        subtitle="Bookings, community, and musical collaboration — we'd love to hear from you."
      />

      <section className="hw-page-section">
        <div className="hw-page-container">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 md:gap-6">
            {contactSections.map((section, index) => (
              <ScrollReveal key={section.title} delay={index * 0.08}>
                <article
                  className="h-full px-5 py-6 sm:px-6 md:px-8 md:py-9"
                  style={{
                    border: "1px solid rgba(204,17,51,0.2)",
                    background: "rgba(31, 0, 13, 0.45)",
                  }}
                >
                  <p
                    className="mb-3 text-xs uppercase tracking-[0.35em] md:mb-5"
                    style={{ color: "var(--accent-red-bright)", fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {section.eyebrow}
                  </p>
                  <h2
                    className="font-normal leading-none"
                    style={{
                      color: "var(--text-primary)",
                      fontFamily: "var(--font-bebas)",
                      fontSize: "clamp(2.25rem, 4vw, 3.25rem)",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {section.title}
                  </h2>
                  <div className="my-4 h-px w-12 md:my-5" style={{ background: "var(--accent-red)" }} />
                  <p
                    className="text-[0.9375rem] leading-7 md:text-base"
                    style={{ color: "var(--text-secondary)", fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {section.body}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.2}>
            <div
              className="mt-4 px-5 py-6 text-center sm:px-6 md:mt-8 md:px-8"
              style={{
                border: "1px solid rgba(204,17,51,0.2)",
                background: "var(--bg-elevated)",
              }}
            >
              <p
                className="text-[0.9375rem] leading-7 md:text-base"
                style={{ color: "var(--text-secondary)", fontFamily: "var(--font-space-grotesk)" }}
              >
                Please direct any inquiry to{" "}
                <strong className="text-[var(--accent-cream)]">haz_studio</strong> on Discord or{" "}
                <strong className="whitespace-nowrap text-[var(--accent-cream)]">Dr-Haz</strong> on WeChat.
              </p>
              <div
                className="mx-auto mt-4 grid max-w-md grid-cols-1 gap-3 sm:grid-cols-2"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                <a
                  href={socialLinks.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`hw-btn-red border border-[var(--accent-red)] bg-[var(--accent-red)] text-white ${ACTION_BUTTON}`}
                >
                  <DiscordIcon size={16} />
                  Discord
                </a>
                <WeChatContactButton
                  className={`hw-btn-ghost border border-[rgba(245,230,200,0.35)] text-[var(--accent-cream)] ${ACTION_BUTTON}`}
                >
                  <WeChatIcon size={16} />
                  WeChat
                </WeChatContactButton>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
