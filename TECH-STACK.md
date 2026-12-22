# Tech stack

- Next.js (App Router), TypeScript, Tailwind CSS. Built as a **static export** (`output: "export"`, `trailingSlash: true`, images unoptimized).
- Hosting: normal PHP server. No Node, no database.
- `api/list.php` (PHP 7.4+, no libraries) scans `content/` and returns one JSON answer. The page fetches it once (`lib/content.ts`) and all sections share it. On static preview hosts without PHP (such as Vercel), `npm run build` also runs `scripts/pack-export.mjs` to copy `content/` into `out/content/` and write `out/content/list.json` as an automatic fallback (while copying `api/list.php` into `out/api/list.php` for the college PHP server).
- `NEXT_PUBLIC_BASE_PATH` sets the sub-folder if the site is not at the server root (empty by default).

## Local development

`npm run dev` runs `scripts/dev-list.mjs`. It plays the role of PHP: it builds the same JSON from the local `content/` folder on port 3001 and starts `next dev`. Next forwards `/api/list.php` and `/content/*` to it (rewrites only exist in dev, because rewrites are not allowed in export mode).
Keep `api/list.php` and `scripts/dev-list.mjs` in step.

## Code map

| Path | Purpose |
| --- | --- |
| `lib/content.ts` | Types, `loadContent()`, `useContent()`, `assetUrl()` |
| `components/layout/Container.tsx` | Shared wrapper (max 1920px, padding 16/32/48px) |
| `components/effects/AnimatedBackground.tsx` | Fixed background: particles + floating icons |
| `components/home/TeamPhotoSection.tsx` | Full-width team photo hero; shows a single photo or 10s opacity cross-fade slideshow (with dots, touch swipe, tab-hide pause, and `prefers-reduced-motion` support) when `content/team-photo/` has 2+ images |
| `components/home/HighlightsStrip.tsx` | Scrolling highlights strip |
| `components/home/EventsSection.tsx` | Events grid grouped by June–May academic year, glass cards, PDF link |
| `components/home/GlimpsesViewer.tsx` | Cascade photo carousel + full-screen lightbox (renders only current + 2 neighbours) |
| `components/home/CommitteeSection.tsx` | Three committee groups (`faculty`, `te`, `se`) from CSV under a centred "Core Committee" heading |
| `components/home/MemberCard.tsx` | Glass member card with round photo (`object-top`) and initials avatar fallback |
| `components/home/CollegeDetails.tsx` | Bottom glass card with Contact, Cultural Committee email/Instagram, social links, How to Reach Us map, and bottom "Update guide" link to `/guide` |
| `app/guide/page.tsx` | Plain, animation-free `/guide` page with the complete Media Cell update and deployment manual (kept in sync with `UPDATE-GUIDE.md`) |
| `scripts/make-dummy-photos.mjs` | Generates 400×400 warm-gradient SVG placeholders for missing committee photos without overwriting existing photos |

## Photo sizes

Photos are served straight from `content/` with no server-side resizing:
- **Event & highlight photos:** around **1600px wide** and **under 500 KB** (JPG/WebP/AVIF).
- **Committee member photos:** around **600×600px square** and **under 150 KB** (JPG/WebP/PNG).

## JSON answer of list.php

`teamPhoto` (first image or `null`, kept for backward compatibility), `teamPhotos[]` (all images in `content/team-photo/` in natural filename order), `highlights[]`, `events[]` (slug, info, cover, pdf, pdfName, photos[]), `committee` (`{ faculty: Member[], te: Member[], se: Member[] }` read from CSVs in `content/committee/`, each member with `name`, `role`, `department`, `group`, `photo`, `photoUrl`), `college`, `warnings[]`. Paths are relative to the site root, for example `content/team-photo/a.jpg`.
