"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import { useBodyScrollLock } from "@/lib/use-body-scroll-lock";

export type QrDialogContent = {
  title: string;
  qrSrc: string;
  qrAlt: string;
  qrWidth: number;
  qrHeight: number;
  description?: string;
  /** Optional deep link, e.g. a profile URL to open the app directly on a phone. */
  action?: { href: string; label: string };
};

export const WECHAT_QR: QrDialogContent = {
  title: "Join WeChat",
  qrSrc: "/photos/wechat-qr.jpg",
  qrAlt: "WeChat QR code for Dr-Haz",
  qrWidth: 716,
  qrHeight: 715,
  description:
    'Add Dr-Haz as a contact to join the audience group chat. Write "Human Wannabes" in the message line.',
};

export const REDNOTE_QR: QrDialogContent = {
  title: "Follow on RedNote",
  qrSrc: "/photos/rednote-qr.jpg",
  qrAlt: "RedNote profile QR code",
  qrWidth: 987,
  qrHeight: 1347,
  description: "Scan the QR code to follow Human Wannabes on RedNote.",
};

interface Props {
  content: QrDialogContent;
  onClose: () => void;
}

/**
 * Accessible QR-code modal: Escape and backdrop close it, background scroll is
 * locked, focus moves into the dialog and returns to the trigger on close.
 * On a phone the QR can't be scanned from its own screen, so we remind users
 * they can screenshot it and scan from their photo library.
 */
export default function QrDialog({ content, onClose }: Props) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  useBodyScrollLock(true);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto overscroll-contain bg-black/80 p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onClick={onClose}
    >
      <div
        className="my-auto w-full max-w-[340px] border border-[rgba(245,230,200,0.22)] bg-[var(--bg-surface)] p-5 text-center shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <h2
          id={titleId}
          className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--accent-cream)]"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          {content.title}
        </h2>
        <div className="mx-auto mt-5 max-w-[260px] overflow-hidden bg-white p-3">
          <Image
            src={content.qrSrc}
            alt={content.qrAlt}
            width={content.qrWidth}
            height={content.qrHeight}
            className="h-auto max-h-[46svh] w-full object-contain"
            unoptimized
          />
        </div>
        {content.description && (
          <p
            className="mt-5 text-sm leading-6 text-[var(--text-secondary)]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {content.description}
          </p>
        )}
        <p
          className="mt-3 text-xs leading-5 text-[var(--text-secondary)] opacity-80 md:hidden"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          On your phone? Screenshot this code, then scan it from your photos in the app.
        </p>
        {content.action && (
          <a
            href={content.action.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hw-btn-ghost hw-press mt-5 inline-flex h-12 w-full items-center justify-center border border-[rgba(245,230,200,0.35)] px-5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-cream)]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {content.action.label}
          </a>
        )}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="hw-btn-red hw-press mt-5 inline-flex h-12 w-full items-center justify-center border border-[var(--accent-red)] bg-[var(--accent-red)] px-5 text-xs font-semibold uppercase tracking-[0.18em] text-white"
          style={{ fontFamily: "var(--font-space-grotesk)" }}
        >
          Close
        </button>
      </div>
    </div>
  );
}
