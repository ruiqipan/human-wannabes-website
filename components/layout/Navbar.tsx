"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState, useEffect, type ReactNode } from "react";
import { socialLinks } from "@/data/band-info";
import QrDialog, { REDNOTE_QR, WECHAT_QR, type QrDialogContent } from "@/components/ui/QrDialog";
import {
  DiscordIcon,
  InstagramIcon,
  RedNoteIcon,
  WeChatIcon,
  YouTubeIcon,
} from "@/components/ui/SocialIcons";
import { useBodyScrollLock } from "@/lib/use-body-scroll-lock";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/video", label: "Video" },
  { href: "/music", label: "Music" },
  { href: "/photos", label: "Photos" },
  { href: "/contact", label: "Contact" },
];

type SocialItem =
  | { label: string; icon: ReactNode; href: string }
  | { label: string; icon: ReactNode; qr: QrDialogContent };

const socialItems: SocialItem[] = [
  { label: "Instagram", icon: <InstagramIcon size={20} />, href: socialLinks.instagram },
  { label: "YouTube", icon: <YouTubeIcon size={20} />, href: socialLinks.youtube },
  { label: "Discord", icon: <DiscordIcon size={20} />, href: socialLinks.discord },
  { label: "WeChat", icon: <WeChatIcon size={20} />, qr: WECHAT_QR },
  { label: "RedNote", icon: <RedNoteIcon size={20} />, qr: REDNOTE_QR },
];

const MENU_ID = "mobile-menu";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [qr, setQr] = useState<QrDialogContent | null>(null);
  const pathname = usePathname();

  // Close the menu whenever the route changes (incl. browser back/forward).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useBodyScrollLock(open);

  // Escape closes the menu; widening past the mobile breakpoint does too.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onChange = () => desktop.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onChange);
    };
  }, [open]);

  const solid = scrolled || open;
  const gutter = {
    paddingLeft: "max(var(--page-gutter), env(safe-area-inset-left))",
    paddingRight: "max(var(--page-gutter), env(safe-area-inset-right))",
  };

  return (
    <>
      <nav
        aria-label="Main"
        className="fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300"
        style={{
          height: 64,
          background: solid ? "rgba(10, 0, 5, 0.95)" : "rgba(10, 0, 5, 0)",
          backdropFilter: solid ? "blur(12px)" : "none",
          WebkitBackdropFilter: solid ? "blur(12px)" : "none",
          borderBottom: `1px solid ${solid ? "rgba(204, 17, 51, 0.2)" : "transparent"}`,
        }}
      >
        <div className="h-full hw-page-container flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            aria-label="Human Wannabes home"
            className="flex max-w-[calc(100vw-8.5rem)] items-center gap-2.5 leading-none select-none sm:gap-3"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/photos/hw-simp-logo-white.png"
              alt=""
              width={1584}
              height={792}
              className="h-11 w-11 flex-shrink-0 object-contain object-center sm:h-12 sm:w-12"
              unoptimized
              aria-hidden
            />
            <span className="flex min-w-0 flex-col">
              <span
                className="truncate text-lg sm:text-xl md:text-2xl font-normal tracking-[0.06em] sm:tracking-wider"
                style={{ fontFamily: "var(--font-bebas)", color: "var(--text-primary)" }}
              >
                Human Wannabes
              </span>
              <span
                className="text-[0.625rem] tracking-[0.25em] uppercase"
                style={{ fontFamily: "var(--font-space-grotesk)", color: "var(--accent-red-bright)" }}
              >
                Philadelphia
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-5 lg:gap-8">
            {navLinks.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className="hw-link relative text-xs tracking-[0.2em] uppercase transition-colors duration-200 py-1"
                  style={{
                    fontFamily: "var(--font-space-grotesk)",
                    color: active ? "var(--text-primary)" : "var(--text-secondary)",
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {l.label}
                  {active && (
                    <span
                      className="absolute -bottom-0.5 left-0 right-0 h-px"
                      style={{ background: "var(--accent-red)" }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Social + hamburger */}
          <div className="flex items-center gap-5">
            <div className="hidden lg:flex items-center gap-4">
              {socialItems.map((item) =>
                "href" in item ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="transition-opacity duration-200 opacity-50 hover:opacity-100"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.icon}
                  </a>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setQr(item.qr)}
                    aria-label={item.label}
                    className="transition-opacity duration-200 opacity-50 hover:opacity-100"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.icon}
                  </button>
                ),
              )}
            </div>
            <button
              type="button"
              className="md:hidden -mr-2.5 flex items-center justify-center w-11 h-11"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls={MENU_ID}
              style={{ color: "var(--text-primary)" }}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu: slides down beneath the navbar, which stays visible
          so the logo and close button don't jump. */}
      <div
        id={MENU_ID}
        className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto overscroll-contain md:hidden transition-[opacity,transform,visibility] duration-300 ease-out"
        style={{
          background: "var(--bg-base)",
          opacity: open ? 1 : 0,
          transform: open ? "translateY(0)" : "translateY(-12px)",
          visibility: open ? "visible" : "hidden",
        }}
        aria-hidden={!open}
        inert={!open}
      >
        <ul className="flex flex-col pt-4 pb-6">
          {navLinks.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className="flex items-center justify-between border-b py-[clamp(0.6rem,2.2svh,1rem)] text-[2.5rem] leading-none font-normal tracking-wider active:bg-white/5"
                  style={{
                    fontFamily: "var(--font-bebas)",
                    color: active ? "var(--accent-red-bright)" : "var(--text-primary)",
                    borderColor: "rgba(204,17,51,0.15)",
                    ...gutter,
                  }}
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className="text-base"
                    style={{ color: active ? "var(--accent-red-bright)" : "var(--text-secondary)", opacity: 0.6 }}
                  >
                    →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Social tiles: five equal columns always fit, even at 320px */}
        <div
          className="mt-auto border-t pt-5"
          style={{
            borderColor: "rgba(204,17,51,0.2)",
            paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
            ...gutter,
          }}
        >
          <p
            className="mb-3 text-[0.6875rem] uppercase tracking-[0.3em]"
            style={{ color: "var(--accent-red-bright)", fontFamily: "var(--font-space-grotesk)" }}
          >
            Follow us
          </p>
          <div className="grid grid-cols-5 gap-2">
            {socialItems.map((item) => {
              const tileClass =
                "hw-press flex min-h-16 flex-col items-center justify-center gap-1.5 border text-[0.625rem] uppercase tracking-[0.08em]";
              const tileStyle = {
                color: "var(--text-secondary)",
                borderColor: "rgba(204,17,51,0.25)",
                background: "rgba(31, 0, 13, 0.45)",
                fontFamily: "var(--font-space-grotesk)",
              };
              return "href" in item ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={tileClass}
                  style={tileStyle}
                >
                  {item.icon}
                  {item.label}
                </a>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setQr(item.qr);
                  }}
                  className={tileClass}
                  style={tileStyle}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {qr && <QrDialog content={qr} onClose={() => setQr(null)} />}
    </>
  );
}
