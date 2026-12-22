// All data loading for the site lives here.
// The page calls api/list.php once and every section shares the answer.

import { useEffect, useState } from "react";

// Same value as in next.config.ts (empty by default, trailing slashes stripped)
const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");
// Set automatically during Vercel builds so static previews skip the 404 /api/list.php round-trip
const IS_VERCEL_STATIC = process.env.NEXT_PUBLIC_VERCEL_STATIC === "1";

export type EventInfo = {
  name: string;
  date: string; // YYYY-MM-DD, empty when unknown
  venue: string;
  description: string;
};

export type EventItem = {
  slug: string;
  info: EventInfo;
  cover: string | null;
  pdf: string | null;
  pdfName: string | null;
  photos: string[];
};

export type MemberGroup = "faculty" | "te" | "se";

export type Member = {
  name: string;
  role: string;
  department: string;
  group: MemberGroup;
  photo: string;
  photoUrl: string | null;
};

export type CommitteeGroups = {
  faculty: Member[];
  te: Member[];
  se: Member[];
};

export type College = {
  name: string;
  website: string;
  address: string;
  phones: string[];
  mobiles: string[];
  email: string;
  culturalEmail: string;
  culturalInstagram: string;
  instagram: string;
  facebook: string;
  youtube: string;
  linkedin: string;
  mapEmbed: string;
  mapLink: string;
  coordinates: string;
};

export type SiteContent = {
  teamPhoto: string | null;
  highlights: string[];
  events: EventItem[];
  committee: CommitteeGroups;
  college: College | null;
  warnings: string[];
};

// What every section gets when the server cannot be reached.
const EMPTY_CONTENT: SiteContent = {
  teamPhoto: null,
  highlights: [],
  events: [],
  committee: { faculty: [], te: [], se: [] },
  college: null,
  warnings: [],
};

// Turn a path like "content/team-photo/a.jpg" into a full URL for the page.
export function assetUrl(path: string): string {
  return `${BASE_PATH}/${path}`;
}

// Keep the answer so the server is asked only once per page load.
let pending: Promise<SiteContent> | null = null;

// Fetch JSON helper that checks Content-Type so raw unexecuted PHP text is rejected cleanly.
async function fetchContentJson(
  url: string,
  cacheMode: RequestCache = "no-store"
): Promise<Partial<SiteContent>> {
  const res = await fetch(url, { cache: cacheMode });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  const text = await res.text();
  if (text.trimStart().startsWith("<?php")) {
    throw new Error("PHP is not executed on this host");
  }
  return JSON.parse(text) as Partial<SiteContent>;
}

// Fetch api/list.php first on the college PHP server & local dev.
// On Vercel static previews (or if the host does not run PHP), load content/list.json directly.
export function loadContent(): Promise<SiteContent> {
  if (!pending) {
    const request = IS_VERCEL_STATIC
      ? fetchContentJson(`${BASE_PATH}/content/list.json`, "default")
      : fetchContentJson(`${BASE_PATH}/api/list.php`, "no-store").catch(() =>
          fetchContentJson(`${BASE_PATH}/content/list.json`, "default")
        );

    pending = request
      .then((data) => ({ ...EMPTY_CONTENT, ...data }))
      .catch(() => ({ ...EMPTY_CONTENT, warnings: ["Could not load api/list.php"] }));
  }
  return pending;
}

// Hook used by the sections. "content" is null while loading.
export function useContent(): { content: SiteContent | null; loading: boolean } {
  const [content, setContent] = useState<SiteContent | null>(null);

  useEffect(() => {
    let active = true;
    loadContent().then((data) => {
      if (active) setContent(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return { content, loading: content === null };
}
