"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { assetUrl, type EventItem } from "@/lib/content";

// Readable date like "29 Aug 2026"
export function formatEventDate(dateStr: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!m) return dateStr;
  const dt = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (Number.isNaN(dt.getTime())) return dateStr;
  return dt.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

type Props = {
  event: EventItem;
  onClose: () => void;
};

export default function GlimpsesViewer({ event, onClose }: Props) {
  const photos = event.photos;
  const total = photos.length;
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const goTo = useCallback(
    (next: number) => {
      if (next < 0 || next >= total || next === index) return;
      setPrevIndex(index);
      setIndex(next);
    },
    [index, total]
  );

  // Drop the outgoing slide from DOM once the 380ms CSS glide finishes
  useEffect(() => {
    if (prevIndex === null) return;
    const t = window.setTimeout(() => setPrevIndex(null), 420);
    return () => window.clearTimeout(t);
  }, [prevIndex, index]);

  // Preload only the previous and next neighbour photos (never all of them)
  useEffect(() => {
    const neighbours = [photos[index - 1], photos[index + 1]].filter(Boolean);
    neighbours.forEach((p) => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = assetUrl(p);
    });
  }, [index, photos]);

  // Lock page scroll while open and restore focus on close
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      previousFocus?.focus?.();
    };
  }, []);

  // Keyboard navigation + focus trap inside the modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        if (lightbox) setLightbox(false);
        else onClose();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(index + 1);
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(index - 1);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goTo, index, lightbox, onClose]);

  // Touch swipe left / right
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goTo(index + 1);
      else goTo(index - 1);
    }
  };

  // Render only the current photo, its immediate left/right neighbours,
  // and any outgoing/incoming neighbour needed during the 380ms cascade glide.
  const indicesToRender: number[] = [];
  for (let i = 0; i < total; i++) {
    const nearCurrent = Math.abs(i - index) <= 1;
    const nearPrevious = prevIndex !== null && Math.abs(i - prevIndex) <= 1;
    if (nearCurrent || nearPrevious) indicesToRender.push(i);
  }

  const formattedDate = event.info.date ? formatEventDate(event.info.date) : "";

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${event.info.name} glimpses`}
      className="fixed inset-0 z-[200] flex flex-col bg-black/92 select-none"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Top bar: event name, date, counter, close button */}
      <div className="relative z-30 flex items-center justify-between gap-3 border-b border-white/10 bg-black/60 px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <h3 className="truncate text-base font-bold text-white sm:text-lg">
            {event.info.name}
          </h3>
          {formattedDate && (
            <p className="text-xs text-[var(--text-muted)]">{formattedDate}</p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <span
            aria-live="polite"
            className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white sm:text-sm"
          >
            {index + 1} / {total}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close glimpses viewer"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Cascade carousel stage */}
      <div
        className="relative flex-1 w-full overflow-hidden"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {indicesToRender.map((i) => {
          const offset = i - index;
          const isVisibleThree = Math.abs(offset) <= 1;
          const posClass =
            offset === 0
              ? "glimpse-slide-center"
              : offset === -1
                ? "glimpse-slide-left"
                : offset === 1
                  ? "glimpse-slide-right"
                  : offset < -1
                    ? "glimpse-slide-far-left"
                    : "glimpse-slide-far-right";

          const handleClick = () => {
            if (offset === 0) setLightbox(true);
            else if (offset === -1) goTo(index - 1);
            else if (offset === 1) goTo(index + 1);
          };

          const label =
            offset === 0
              ? `Open photo ${i + 1} of ${total} in full screen`
              : offset === -1
                ? `Show previous photo (${i + 1} of ${total})`
                : offset === 1
                  ? `Show next photo (${i + 1} of ${total})`
                  : undefined;

          return (
            <button
              key={photos[i]}
              type="button"
              onClick={handleClick}
              tabIndex={isVisibleThree ? 0 : -1}
              aria-hidden={!isVisibleThree || undefined}
              aria-label={label}
              className={`glimpse-slide ${posClass} ${isVisibleThree ? "glimpse-slide-active" : ""} flex items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#0f0303] shadow-2xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d97706]`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl(photos[i])}
                alt={`${event.info.name} photo ${i + 1} of ${total}`}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="max-h-full max-w-full rounded-xl object-contain"
              />
            </button>
          );
        })}

        {/* Optional arrow buttons for keyboard/screen-reader and clear desktop clicking */}
        {index > 0 && (
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous photo"
            className="absolute left-2 sm:left-5 top-1/2 z-30 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white transition hover:bg-black/90 cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>
        )}
        {index < total - 1 && (
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next photo"
            className="absolute right-2 sm:right-5 top-1/2 z-30 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white transition hover:bg-black/90 cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>
        )}
      </div>

      {/* Full-screen lightbox when the centre photo is clicked */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${event.info.name} full screen photo`}
          onClick={() => setLightbox(false)}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/96 p-2 sm:p-6 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox(false);
            }}
            aria-label="Exit full screen photo"
            className="fixed top-4 right-4 z-[120] flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/80 text-white transition hover:bg-white/20 cursor-pointer"
          >
            <X size={20} />
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetUrl(photos[index])}
            alt={`${event.info.name} photo ${index + 1} full screen`}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="max-h-[96vh] max-w-[96vw] object-contain"
          />
        </div>
      )}
    </div>,
    document.body
  );
}
