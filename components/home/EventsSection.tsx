"use client";

import { useMemo, useState } from "react";
import { Calendar, FileText, Images, MapPin } from "lucide-react";
import Container from "@/components/layout/Container";
import GlimpsesViewer, { formatEventDate } from "@/components/home/GlimpsesViewer";
import { assetUrl, useContent, type EventItem } from "@/lib/content";

// Compute academic year (June to May) from YYYY-MM-DD, falling back to slug year prefix.
// Example: 2026-08-15 -> "2026-27", 2026-01-26 -> "2025-26". Never hardcoded.
function academicYearOf(ev: EventItem): { label: string; startYear: number } {
  const m = /^(\d{4})-(\d{2})/.exec(ev.info.date.trim());
  if (m) {
    const year = Number(m[1]);
    const month = Number(m[2]);
    const start = month >= 6 ? year : year - 1;
    const endShort = String((start + 1) % 100).padStart(2, "0");
    return { label: `${start}-${endShort}`, startYear: start };
  }
  const slugMatch = /^(\d{4})/.exec(ev.slug);
  if (slugMatch) {
    const start = Number(slugMatch[1]);
    const endShort = String((start + 1) % 100).padStart(2, "0");
    return { label: `${start}-${endShort}`, startYear: start };
  }
  return { label: "Other", startYear: 0 };
}

type YearGroup = {
  label: string;
  startYear: number;
  items: EventItem[];
};

// Responsive grid: 2 smaller cols below 640px, 2 at 640px, 3 at 1024px, 4 at 1280px, 5 at 1536px+.
const GRID =
  "grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 lg:gap-6";

function EventCard({
  event,
  onOpenGlimpses,
}: {
  event: EventItem;
  onOpenGlimpses: (ev: EventItem) => void;
}) {
  const preview = event.cover || event.photos[0] || null;
  const hasPhotos = event.photos.length > 0;
  // Build the URL-encoded PDF link from pdfName (or fall back to pdf if already encoded)
  const pdfPath = event.pdfName
    ? ["content", "events", event.slug, event.pdfName].map(encodeURIComponent).join("/")
    : event.pdf;
  const dateText = event.info.date ? formatEventDate(event.info.date) : "";

  return (
    <article className="glass-card flex flex-col overflow-hidden rounded-2xl backdrop-blur-[12px]">
      {/* Cover / first photo */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#120303]">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={assetUrl(preview)}
            alt={event.info.name}
            width={640}
            height={400}
            loading="lazy"
            fetchPriority="low"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-3 text-center text-xs text-[var(--text-muted)]">
            No cover photo
          </div>
        )}
        {hasPhotos && (
          <span className="absolute top-2.5 right-2.5 rounded-full border border-white/15 bg-black/70 px-2.5 py-0.5 text-[11px] font-medium text-white">
            {event.photos.length} {event.photos.length === 1 ? "photo" : "photos"}
          </span>
        )}
      </div>

      {/* Event info + action buttons */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-3 sm:p-4">
        <div className="space-y-1.5">
          <h3 className="line-clamp-2 text-sm font-bold leading-snug text-white sm:text-base lg:text-lg">
            {event.info.name}
          </h3>

          {(dateText || event.info.venue) && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[var(--text-muted)] sm:text-xs">
              {dateText && (
                <span className="inline-flex items-center gap-1">
                  <Calendar size={12} className="shrink-0 text-[#d97706]" />
                  {dateText}
                </span>
              )}
              {event.info.venue && (
                <span className="inline-flex items-center gap-1 truncate">
                  <MapPin size={12} className="shrink-0 text-[#d97706]" />
                  <span className="truncate">{event.info.venue}</span>
                </span>
              )}
            </div>
          )}

          {event.info.description && (
            <p className="line-clamp-2 text-xs text-[var(--text-secondary)]">
              {event.info.description}
            </p>
          )}
        </div>

        {/* Action buttons: stacked on narrow phones (<640px), side by side from sm (640px) up */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          {hasPhotos ? (
            <button
              type="button"
              onClick={() => onOpenGlimpses(event)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#d97706] px-2.5 py-2 text-[11px] font-semibold leading-tight text-center text-white transition hover:bg-[#b45309] sm:text-xs cursor-pointer"
            >
              <Images size={13} className="shrink-0" />
              <span>View Glimpses</span>
            </button>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-2 text-[11px] font-medium leading-tight text-center text-white/40 sm:text-xs cursor-not-allowed"
            >
              <Images size={13} className="shrink-0" />
              <span>Photos coming soon</span>
            </button>
          )}

          {pdfPath ? (
            <a
              href={assetUrl(pdfPath)}
              target="_blank"
              rel="noopener noreferrer"
              title={event.pdfName || "Open PDF documentation"}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#d97706]/45 bg-[#d97706]/12 px-2.5 py-2 text-[11px] font-semibold leading-tight text-center text-[#fcd34d] transition hover:border-[#d97706] hover:bg-[#d97706]/25 sm:text-xs"
            >
              <FileText size={13} className="shrink-0" />
              <span>View PDF Documentation</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-2 text-[11px] font-medium leading-tight text-center text-white/40 sm:text-xs cursor-not-allowed"
            >
              <FileText size={13} className="shrink-0" />
              <span>PDF coming soon</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function EventsSection() {
  const { content, loading } = useContent();
  const events = useMemo(() => content?.events ?? [], [content]);
  const [activeEvent, setActiveEvent] = useState<EventItem | null>(null);

  // Group events by computed June-May academic year, newest academic year first
  const groups = useMemo<YearGroup[]>(() => {
    const map = new Map<string, YearGroup>();
    for (const ev of events) {
      const { label, startYear } = academicYearOf(ev);
      const existing = map.get(label);
      if (existing) {
        existing.items.push(ev);
      } else {
        map.set(label, { label, startYear, items: [ev] });
      }
    }
    return Array.from(map.values()).sort((a, b) => b.startYear - a.startYear);
  }, [events]);

  // Skeleton cards while loading
  if (loading) {
    return (
      <section aria-label="Cultural events" className="w-full">
        <Container className="space-y-8">
          <div className="h-8 w-36 animate-pulse rounded-lg bg-white/10" />
          <div className={GRID}>
            {[0, 1, 2, 3, 4].map((n) => (
              <div key={n} className="glass-card overflow-hidden rounded-2xl">
                <div className="aspect-[16/10] w-full animate-pulse bg-white/5" />
                <div className="space-y-3 p-4">
                  <div className="h-5 w-3/4 animate-pulse rounded bg-white/10" />
                  <div className="h-3 w-1/2 animate-pulse rounded bg-white/5" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                    <div className="h-8 animate-pulse rounded-xl bg-white/10" />
                    <div className="h-8 animate-pulse rounded-xl bg-white/5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  // Empty state when content/events has no event folders
  if (groups.length === 0) {
    return (
      <section aria-label="Cultural events" className="w-full">
        <Container>
          <div className="glass-card mx-auto max-w-md rounded-2xl px-6 py-8 text-center text-sm text-[var(--text-muted)]">
            Events coming soon
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section aria-label="Cultural events" className="w-full">
      <Container className="space-y-12 lg:space-y-16">
        {groups.map((group) => (
          <div key={group.label} className="space-y-5 lg:space-y-6">
            {/* Academic year heading only (no "Events" heading) */}
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                <span className="gradient-text">{group.label}</span>
              </h2>
              <div className="h-px flex-1 bg-gradient-to-r from-[#d97706]/40 to-transparent" />
            </div>

            <div className={GRID}>
              {group.items.map((ev) => (
                <EventCard
                  key={ev.slug}
                  event={ev}
                  onOpenGlimpses={(item) => setActiveEvent(item)}
                />
              ))}
            </div>
          </div>
        ))}
      </Container>

      {activeEvent && (
        <GlimpsesViewer
          event={activeEvent}
          onClose={() => setActiveEvent(null)}
        />
      )}
    </section>
  );
}
