"use client";

import { useState } from "react";
import { assetUrl, type Member } from "@/lib/content";

// Warm gradient pairs for fallback round initials avatar when a photo is missing or broken
const AVATAR_GRADIENTS = [
  "linear-gradient(135deg, #d97706, #7c2d12)",
  "linear-gradient(135deg, #dc2626, #4c0519)",
  "linear-gradient(135deg, #b45309, #581c87)",
  "linear-gradient(135deg, #ea580c, #881337)",
  "linear-gradient(135deg, #9333ea, #7f1d1d)",
  "linear-gradient(135deg, #c2410c, #3b0764)",
];

function getInitials(name: string): string {
  const cleaned = name.replace(/^(dr|mrs|mr|ms|miss|prof|shri|smt)\.?\s+/i, "").trim();
  const parts = (cleaned || name).split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function pickGradient(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return AVATAR_GRADIENTS[h % AVATAR_GRADIENTS.length];
}

export default function MemberCard({ member }: { member: Member }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const isFaculty = member.group === "faculty";
  const currentUrl = member.photoUrl;
  const showImage = Boolean(currentUrl && failedSrc !== currentUrl);

  // Faculty photos slightly bigger than student photos
  const avatarSize = isFaculty
    ? "h-24 w-24 sm:h-28 sm:w-28 lg:h-32 lg:w-32"
    : "h-20 w-20 sm:h-24 sm:w-24 lg:h-28 lg:w-28";
  const pxDim = isFaculty ? 128 : 112;

  return (
    <article className="committee-item glass-card flex flex-col items-center rounded-2xl p-4 sm:p-5 text-center backdrop-blur-[12px]">
      {/* Round photo or initials avatar */}
      <div
        className={`relative ${avatarSize} shrink-0 overflow-hidden rounded-full border-2 border-[#d97706]/40 bg-[#120303] shadow-md`}
      >
        {showImage && currentUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={assetUrl(currentUrl)}
            alt={member.name}
            width={pxDim}
            height={pxDim}
            loading="lazy"
            fetchPriority="low"
            decoding="async"
            onError={() => setFailedSrc(currentUrl)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div
            aria-hidden="true"
            style={{ background: pickGradient(member.name) }}
            className="flex h-full w-full items-center justify-center text-xl font-bold tracking-wider text-white sm:text-2xl"
          >
            {getInitials(member.name)}
          </div>
        )}
      </div>

      {/* Name, role, department */}
      <div className="mt-3.5 flex flex-col items-center gap-1 w-full">
        <h3 className="text-sm font-bold leading-snug text-white sm:text-base">
          {member.name}
        </h3>
        {member.role && (
          <p className="text-xs font-semibold text-[#f59e0b] sm:text-[13px]">
            {member.role}
          </p>
        )}
        {member.department && (
          <p className="text-[11px] text-[var(--text-muted)] sm:text-xs">
            {member.department}
          </p>
        )}
      </div>
    </article>
  );
}
