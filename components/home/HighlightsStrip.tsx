"use client";

import Container from "@/components/layout/Container";
import { assetUrl, useContent } from "@/lib/content";

// One highlight card: 4:3 ratio, 260px tall on phone, 300px on tablet, 360px on laptop (480x360).
const CARD =
  "relative h-[260px] md:h-[300px] lg:h-[360px] aspect-[4/3] shrink-0 overflow-hidden " +
  "rounded-2xl border border-white/10 bg-[#170404]";

// Minimum cards in one half of the loop so the strip always exceeds wide screens.
const MIN_HALF_CARDS = 8;
const SECONDS_PER_IMAGE = 5;

// Repeat a short list (1..7 images) until one half is wider than any laptop/desktop screen.
function repeatToFill(images: string[]): { src: string; isCopy: boolean }[] {
  const repeats = Math.max(1, Math.ceil(MIN_HALF_CARDS / images.length));
  const out: { src: string; isCopy: boolean }[] = [];
  for (let r = 0; r < repeats; r++) {
    for (const src of images) {
      out.push({ src, isCopy: r > 0 });
    }
  }
  return out;
}

// Short readable label from a path like "content/highlights/01-goonj.jpg" -> "01 goonj"
function altFromPath(path: string, index: number): string {
  const file = decodeURIComponent(path.split("/").pop() || "");
  const clean = file.replace(/\.[a-z0-9.]+$/i, "").replace(/[-_]+/g, " ").trim();
  return clean ? `Highlight: ${clean}` : `Highlight photo ${index + 1}`;
}

export default function HighlightsStrip() {
  const { content, loading } = useContent();
  const highlights = content?.highlights ?? [];

  // Loading state: simple skeleton strip
  if (loading) {
    return (
      <section aria-label="Event highlights" className="relative w-full overflow-hidden">
        <div className="flex gap-3 px-4 lg:gap-4">
          {[0, 1, 2, 3, 4].map((n) => (
            <div key={n} className={`${CARD} animate-pulse`} />
          ))}
        </div>
      </section>
    );
  }

  // Empty state: small card when content/highlights/ has no images
  if (highlights.length === 0) {
    return (
      <section aria-label="Event highlights" className="w-full">
        <Container>
          <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-[#170404] px-6 py-8 text-center text-sm text-[var(--text-muted)]">
            Highlights coming soon
          </div>
        </Container>
      </section>
    );
  }

  const half = repeatToFill(highlights);
  // Constant speed (~5s per card in one half) no matter how many images exist.
  const durationSeconds = half.length * SECONDS_PER_IMAGE;

  return (
    <section aria-label="Event highlights" className="highlights-strip relative w-full">
      <div className="highlights-viewport w-full overflow-hidden">
        <div
          className="highlights-track flex w-max"
          style={{ "--marquee-duration": `${durationSeconds}s` } as React.CSSProperties}
        >
          {/* First half (original items read by screen readers; extra fill copies hidden) */}
          {half.map((item, i) => (
            <div
              key={`a-${i}`}
              aria-hidden={item.isCopy || undefined}
              className={`${CARD} mr-3 lg:mr-4 ${item.isCopy ? "highlights-clone" : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl(item.src)}
                alt={item.isCopy ? "" : altFromPath(item.src, i)}
                width={480}
                height={360}
                loading={i < 4 ? "eager" : "lazy"}
                fetchPriority={i < 4 ? "auto" : "low"}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          ))}

          {/* Second half: exact duplicate so translateX(-50%) loops seamlessly */}
          {half.map((item, i) => (
            <div
              key={`b-${i}`}
              aria-hidden="true"
              className={`${CARD} mr-3 lg:mr-4 highlights-clone`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetUrl(item.src)}
                alt=""
                width={480}
                height={360}
                loading="lazy"
                fetchPriority="low"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Soft edge fades on the left and right sides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-14 lg:w-24"
        style={{ background: "linear-gradient(to right, var(--bg), transparent)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-14 lg:w-24"
        style={{ background: "linear-gradient(to left, var(--bg), transparent)" }}
      />
    </section>
  );
}
