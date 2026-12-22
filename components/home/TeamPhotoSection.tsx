"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { assetUrl, useContent } from "@/lib/content";

// Edge-to-edge full-width hero for the committee team photo (no side padding, no rounded corners).
// Phone: 4:3 aspect ratio. Laptop: 70vh height. Solid background so nothing drifts through.
const FRAME =
  "relative w-full overflow-hidden border-y border-white/10 bg-[#170404] " +
  "aspect-[4/3] lg:aspect-auto lg:h-[70vh] lg:min-h-[380px]";

const SLIDE_INTERVAL_MS = 10_000;

export default function TeamPhotoSection() {
  const { content, loading } = useContent();

  // Full list in natural filename order (falls back to single teamPhoto if needed)
  const photos = useMemo<string[]>(() => {
    if (content?.teamPhotos && content.teamPhotos.length > 0) return content.teamPhotos;
    if (content?.teamPhoto) return [content.teamPhoto];
    return [];
  }, [content]);

  const total = photos.length;
  const [index, setIndex] = useState(0);
  const [mountedIndices, setMountedIndices] = useState<number[]>([0, 1]);
  const [timerTick, setTimerTick] = useState(0);

  const safeIndex = total > 0 ? index % total : 0;
  const nextIndex = total > 1 ? (safeIndex + 1) % total : 0;

  const indexRef = useRef(0);
  useEffect(() => {
    indexRef.current = safeIndex;
  }, [safeIndex]);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  // Preload only the immediate next image in the background
  useEffect(() => {
    if (total < 2) return;
    const nextSrc = photos[nextIndex];
    if (!nextSrc) return;
    const img = new window.Image();
    img.decoding = "async";
    img.src = assetUrl(nextSrc);
  }, [total, nextIndex, photos]);

  // Clean up any pending animation frame on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Move to a target slide; if not mounted yet, mount at opacity 0 first so the 800ms fade plays cleanly
  const goToSlide = useCallback(
    (target: number, restartTimer: boolean) => {
      if (total < 2) return;
      const wrapped = ((target % total) + total) % total;
      const upcoming = (wrapped + 1) % total;

      if (restartTimer) {
        setTimerTick((t) => t + 1);
      }

      const alreadyMounted =
        wrapped === 0 ||
        wrapped === indexRef.current ||
        wrapped === (indexRef.current + 1) % total ||
        mountedIndices.includes(wrapped);

      setMountedIndices((prev) =>
        prev.includes(wrapped) && prev.includes(upcoming)
          ? prev
          : Array.from(new Set([...prev, wrapped, upcoming]))
      );

      if (alreadyMounted) {
        setIndex(wrapped);
      } else {
        if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = window.requestAnimationFrame(() => {
            setIndex(wrapped);
            rafRef.current = null;
          });
        });
      }
    },
    [total, mountedIndices]
  );

  // Automatic 10-second swap; pauses while the browser tab is hidden
  useEffect(() => {
    if (total < 2) return;

    let intervalId: number | null = null;

    const stop = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
    };

    const start = () => {
      stop();
      if (document.hidden) return;
      intervalId = window.setInterval(() => {
        if (!document.hidden) {
          const next = (indexRef.current + 1) % total;
          const afterNext = (next + 1) % total;
          setMountedIndices((prev) =>
            prev.includes(next) && prev.includes(afterNext)
              ? prev
              : Array.from(new Set([...prev, next, afterNext]))
          );
          setIndex(next);
        }
      }, SLIDE_INTERVAL_MS);
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    start();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [total, timerTick]);

  // Touch swipe left / right
  const onTouchStart = (e: React.TouchEvent) => {
    if (total < 2) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (total < 2 || touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goToSlide(safeIndex + 1, true);
      else goToSlide(safeIndex - 1, true);
    }
  };

  // Single photo: exact same simple markup as before
  if (!loading && total === 1) {
    return (
      <section aria-label="Committee team photo" className="w-full pt-4 lg:pt-6">
        <div className={FRAME}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetUrl(photos[0])}
            alt="TSEC Cultural Committee team"
            width={1600}
            height={1000}
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Committee team photo" className="w-full pt-4 lg:pt-6">
      {loading ? (
        // Loading skeleton
        <div className={`${FRAME} animate-pulse`} />
      ) : total >= 2 ? (
        <div
          className={FRAME}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {photos.map((photo, i) => {
            // Render first image, active image, immediate next image, and any previously shown slide
            const shouldMount = i === 0 || i === safeIndex || i === nextIndex || mountedIndices.includes(i);
            if (!shouldMount) return null;
            const isActive = i === safeIndex;

            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={photo}
                src={assetUrl(photo)}
                alt={`TSEC Cultural Committee team photo ${i + 1} of ${total}`}
                width={1600}
                height={1000}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                decoding={i === 0 ? undefined : "async"}
                aria-hidden={!isActive || undefined}
                className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-[800ms] ease-in-out motion-reduce:transition-none motion-reduce:duration-0 ${
                  isActive ? "z-10 opacity-100" : "z-0 opacity-0 pointer-events-none"
                }`}
              />
            );
          })}

          {/* Dots indicator at the bottom of the hero (shown only when 2+ images exist) */}
          <div
            role="tablist"
            aria-label="Team photo slides"
            className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 backdrop-blur-sm"
          >
            {photos.map((photo, i) => {
              const isActive = i === safeIndex;
              return (
                <button
                  key={`dot-${photo}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show team photo ${i + 1} of ${total}`}
                  onClick={() => goToSlide(i, true)}
                  className={`h-2.5 w-2.5 rounded-full transition-colors cursor-pointer ${
                    isActive ? "bg-[#fcd34d]" : "bg-white/45 hover:bg-white/80"
                  }`}
                />
              );
            })}
          </div>
        </div>
      ) : (
        // Friendly empty state
        <div className={`${FRAME} flex items-center justify-center px-6 text-center text-sm text-[var(--text-muted)]`}>
          Team photo coming soon
        </div>
      )}
    </section>
  );
}
