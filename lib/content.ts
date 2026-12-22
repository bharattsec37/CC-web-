// All data loading for the site lives here.
// The page calls api/list.php once and every section shares the answer.

import { useEffect, useState } from "react";

// Same value as in next.config.ts (empty by default, trailing slashes stripped)
const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");
// Per-deploy cache buster on Vercel so browsers never serve stale cached photos across deploys
const ASSET_VERSION = process.env.NEXT_PUBLIC_ASSET_VERSION || "";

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
  teamPhotos: string[];
  highlights: string[];
  events: EventItem[];
  committee: CommitteeGroups;
  college: College | null;
  warnings: string[];
};

// What every section gets when the server cannot be reached.
const EMPTY_CONTENT: SiteContent = {
  teamPhoto: null,
  teamPhotos: [],
  highlights: [],
  events: [],
  committee: { faculty: [], te: [], se: [] },
  college: null,
  warnings: [],
};

// Turn a path like "content/team-photo/a.jpg" into a full URL for the page.
export function assetUrl(path: string): string {
  return ASSET_VERSION ? `${BASE_PATH}/${path}?v=${ASSET_VERSION}` : `${BASE_PATH}/${path}`;
}

// Keep the answer so the server is asked only once per page load.
let pending: Promise<SiteContent> | null = null;

// Fetch JSON helper that checks Content-Type so raw unexecuted PHP text is rejected cleanly.
async function fetchContentJson(url: string): Promise<Partial<SiteContent>> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  const text = await res.text();
  if (text.trimStart().startsWith("<?php")) {
    throw new Error("PHP is not executed on this host");
  }
  return JSON.parse(text) as Partial<SiteContent>;
}

// Fetch api/list.php first (college PHP server & local dev).
// If the host does not run PHP (for example Vercel static preview), fall back to content/list.json
// (kept outside /api/ because Vercel reserves /api/* for Serverless Functions).
export function loadContent(): Promise<SiteContent> {
  if (!pending) {
    pending = fetchContentJson(`${BASE_PATH}/api/list.php`)
      .catch(() => fetchContentJson(`${BASE_PATH}/content/list.json`))
      .then((data) => {
        const merged: SiteContent = { ...EMPTY_CONTENT, ...data };
        if ((!Array.isArray(data.teamPhotos) || data.teamPhotos.length === 0) && merged.teamPhoto) {
          merged.teamPhotos = [merged.teamPhoto];
        }
        return merged;
      })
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
