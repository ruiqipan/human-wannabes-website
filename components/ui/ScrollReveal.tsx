"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
}

const OFFSET = "28px";

/**
 * Fades content in as it scrolls into view.
 *
 * Progressive enhancement: the server HTML is fully visible, so content never
 * depends on JavaScript (slow mobile networks, failed hydration). After mount,
 * only elements that are still below the viewport are hidden and then revealed
 * by an IntersectionObserver; elements already on screen are left alone so
 * nothing flashes. Reduced-motion users get no transition (see globals.css).
 */
export default function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  className,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) return; // already visible: don't hide it

    el.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.dataset.reveal = "shown";
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const style = {
    "--hw-reveal-delay": `${delay}s`,
    "--hw-reveal-y": direction === "up" ? OFFSET : direction === "down" ? `-${OFFSET}` : "0px",
    "--hw-reveal-x": direction === "left" ? OFFSET : direction === "right" ? `-${OFFSET}` : "0px",
  } as CSSProperties;

  return (
    <div ref={ref} className={className ? `hw-reveal ${className}` : "hw-reveal"} style={style}>
      {children}
    </div>
  );
}
