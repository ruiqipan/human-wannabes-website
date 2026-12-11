"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useBodyScrollLock } from "@/lib/use-body-scroll-lock";

export type Photo = {
  src: string;
  alt: string;
  event?: string;
  credits?: string;
  width: number;
  height: number;
};

const PLACEHOLDER_COUNT = 12;

const placeholderEvents = [
  "All",
  "Cherry Blossom Fest",
  "Anime Otapia",
  "OtakuFest",
  "Miku Only",
];

function CameraIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.25 }}>
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}

function PhotoPlaceholder({ index }: { index: number }) {
  const eventLabels = ["Live Performance", "Cherry Blossom Fest", "Anime Otapia", "OtakuFest", "Miku Only", "Backstage", "Group Shot", "Stage Setup", "Crowd Shot", "With Fans", "Convention Hall", "Sound Check"];
  return (
    <div
      className="relative aspect-square overflow-hidden flex items-center justify-center"
      style={{
        background: "#150010",
        border: "1px solid rgba(204,17,51,0.15)",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, rgba(204,17,51,0.03) 0, rgba(204,17,51,0.03) 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }}
      />
      {/* Corner brackets */}
      <div className="absolute top-2 left-2 pointer-events-none opacity-20">
        <div className="w-4 h-px" style={{ background: "var(--accent-red)" }} />
        <div className="w-px h-4" style={{ background: "var(--accent-red)" }} />
      </div>
      <div className="absolute bottom-2 right-2 pointer-events-none opacity-20 flex flex-col items-end">
        <div className="w-px h-4" style={{ background: "var(--accent-red)" }} />
        <div className="w-4 h-px" style={{ background: "var(--accent-red)" }} />
      </div>
      <div className="relative flex flex-col items-center gap-2">
        <CameraIcon />
        <p
          className="text-xs tracking-[0.15em] uppercase text-center px-2"
          style={{ color: "var(--text-secondary)", fontFamily: "var(--font-space-grotesk)", fontSize: "0.625rem" }}
        >
          {eventLabels[index % eventLabels.length]}
        </p>
      </div>
    </div>
  );
}

interface Props {
  photos?: Photo[];
}

const ui = { fontFamily: "var(--font-space-grotesk)" };

function Lightbox({
  photos,
  index,
  onIndexChange,
  onClose,
}: {
  photos: Photo[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const photo = photos[index];
  const count = photos.length;
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  useBodyScrollLock(true);

  const go = useCallback(
    (delta: number) => onIndexChange((index + delta + count) % count),
    [index, count, onIndexChange],
  );

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    return () => previouslyFocused?.focus?.({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") go(1);
      else if (event.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const navButton =
    "flex h-12 w-12 items-center justify-center rounded-full bg-black/50 text-white/85 transition-colors hover:bg-black/70 hover:text-white";

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-[#050003]"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={onClose}
      onTouchStart={(e) => {
        touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={(e) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || count < 2) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
      }}
    >
      {/* Top bar */}
      <div
        className="flex shrink-0 items-center justify-between px-4"
        style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-xs uppercase tracking-[0.2em] text-white/70" style={ui} aria-live="polite">
          {index + 1} / {count}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="-mr-2 flex h-12 w-12 items-center justify-center text-white/85 hover:text-white"
          aria-label="Close photo viewer"
        >
          <X size={26} />
        </button>
      </div>

      {/* Image */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 md:px-20">
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          unoptimized
          className="h-auto max-h-full w-auto max-w-full object-contain"
          onClick={(e) => e.stopPropagation()}
        />
        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className={`absolute left-2 top-1/2 hidden -translate-y-1/2 md:flex ${navButton}`}
            >
              <ChevronLeft size={26} />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className={`absolute right-2 top-1/2 hidden -translate-y-1/2 md:flex ${navButton}`}
            >
              <ChevronRight size={26} />
            </button>
          </>
        )}
      </div>

      {/* Bottom bar: credits + thumb-reachable prev/next on phones */}
      <div
        className="flex shrink-0 items-center justify-between gap-3 px-4 pt-3"
        style={{ paddingBottom: "max(1rem, env(safe-area-inset-bottom))" }}
        onClick={(e) => e.stopPropagation()}
      >
        {count > 1 && (
          <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className={`md:hidden ${navButton}`}>
            <ChevronLeft size={24} />
          </button>
        )}
        <p
          className="min-w-0 flex-1 text-center text-[0.6875rem] uppercase tracking-[0.08em] text-white/70"
          style={ui}
        >
          {[photo.event, photo.credits && `Credit: ${photo.credits}`].filter(Boolean).join(" · ")}
        </p>
        {count > 1 && (
          <button type="button" aria-label="Next photo" onClick={() => go(1)} className={`md:hidden ${navButton}`}>
            <ChevronRight size={24} />
          </button>
        )}
      </div>
    </div>
  );
}

export default function PhotoGrid({ photos }: Props) {
  const [filter, setFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const hasRealPhotos = photos && photos.length > 0;
  const filtered = hasRealPhotos
    ? (filter === "All" ? photos : photos.filter((p) => p.event === filter))
    : null;

  const allEvents = hasRealPhotos
    ? ["All", ...Array.from(new Set(photos.filter((p) => p.event).map((p) => p.event as string)))]
    : placeholderEvents;

  return (
    <div>
      {/* Filter chips: one swipeable row on phones, wrapping on larger screens */}
      {allEvents.length > 1 && (
        <div
          className="hw-bleed-x hw-no-scrollbar mb-6 flex gap-2 overflow-x-auto md:mb-10 md:flex-wrap md:gap-3"
          role="group"
          aria-label="Filter photos by event"
        >
          {allEvents.map((e) => {
            const active = filter === e;
            return (
              <button
                key={e}
                type="button"
                onClick={() => setFilter(e)}
                aria-pressed={active}
                className="hw-press min-h-10 shrink-0 whitespace-nowrap px-4 text-xs uppercase tracking-[0.18em] transition-colors duration-200"
                style={{
                  ...ui,
                  background: active ? "var(--accent-red)" : "transparent",
                  color: active ? "#fff" : "var(--text-secondary)",
                  border: active ? "1px solid var(--accent-red)" : "1px solid rgba(204,17,51,0.3)",
                }}
              >
                {e}
              </button>
            );
          })}
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {hasRealPhotos && filtered
          ? filtered.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                className="group relative block aspect-square overflow-hidden"
                style={{ background: "var(--bg-elevated)" }}
                onClick={() => setLightboxIndex(i)}
                aria-label={`Open photo: ${photo.alt}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {photo.credits && (
                  <div
                    className="absolute inset-0 hidden items-end p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:flex"
                    style={{ background: "linear-gradient(to top, rgba(10,0,5,0.7) 0%, transparent 50%)" }}
                  >
                    <p
                      className="text-[10px] uppercase tracking-[0.08em]"
                      style={{ color: "rgba(255,255,255,0.78)", ...ui }}
                    >
                      Credit: {photo.credits}
                    </p>
                  </div>
                )}
              </button>
            ))
          : Array.from({ length: PLACEHOLDER_COUNT }).map((_, i) => (
              <PhotoPlaceholder key={i} index={i} />
            ))}
      </div>

      {filtered && lightboxIndex !== null && filtered[lightboxIndex] && (
        <Lightbox
          photos={filtered}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </div>
  );
}
