"use client";

import { assetUrl, useContent } from "@/lib/content";

// Edge-to-edge full-width hero for the committee team photo (no side padding, no rounded corners).
// Phone: 4:3 aspect ratio. Laptop: 70vh height. Solid background so nothing drifts through.
const FRAME =
  "relative w-full overflow-hidden border-y border-white/10 bg-[#170404] " +
  "aspect-[4/3] lg:aspect-auto lg:h-[70vh] lg:min-h-[380px]";

export default function TeamPhotoSection() {
  const { content, loading } = useContent();
  const photo = content?.teamPhoto ?? null;

  return (
    <section aria-label="Committee team photo" className="w-full pt-4 lg:pt-6">
      {loading ? (
        // Loading skeleton
        <div className={`${FRAME} animate-pulse`} />
      ) : photo ? (
        <div className={FRAME}>
          {/* Team photo loads at once (not lazy), it is the first thing people see */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assetUrl(photo)}
            alt="TSEC Cultural Committee team"
            width={1600}
            height={1000}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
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
