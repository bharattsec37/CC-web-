"use client";

import Container from "@/components/layout/Container";
import MemberCard from "@/components/home/MemberCard";
import { useContent, type Member } from "@/lib/content";

export default function CommitteeSection() {
  const { content, loading } = useContent();

  // Skeleton cards while loading
  if (loading) {
    return (
      <section aria-label="Cultural committee members" className="w-full">
        <Container>
          <div className="committee-grid">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="committee-item glass-card flex flex-col items-center rounded-2xl p-4 sm:p-5 backdrop-blur-[12px]"
              >
                <div className="h-20 w-20 sm:h-24 sm:w-24 lg:h-28 lg:w-28 animate-pulse rounded-full bg-white/10" />
                <div className="mt-3.5 h-4 w-3/4 animate-pulse rounded bg-white/10" />
                <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-white/5" />
                <div className="mt-1.5 h-2.5 w-2/5 animate-pulse rounded bg-white/5" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    );
  }

  const groups: { key: "faculty" | "te" | "se"; list: Member[] }[] = [
    { key: "faculty", list: content?.committee?.faculty ?? [] },
    { key: "te", list: content?.committee?.te ?? [] },
    { key: "se", list: content?.committee?.se ?? [] },
  ].filter((g): g is { key: "faculty" | "te" | "se"; list: Member[] } => g.list.length > 0);

  // Empty state if all three groups have nobody
  if (groups.length === 0) {
    return (
      <section aria-label="Cultural committee members" className="w-full">
        <Container>
          <div className="glass-card mx-auto max-w-md rounded-2xl px-6 py-8 text-center text-sm text-[var(--text-muted)] backdrop-blur-[12px]">
            Committee details coming soon
          </div>
        </Container>
      </section>
    );
  }

  // Centred "Core Committee" heading above the member cards; groups separated by 48px / 72px gap
  return (
    <section aria-label="Core Committee" className="w-full">
      <Container className="space-y-8 lg:space-y-12">
        <div className="flex items-center justify-center gap-4">
          <div className="h-px flex-1 max-w-[260px] bg-gradient-to-l from-[#d97706]/45 to-transparent" />
          <h2 className="text-center text-2xl font-bold tracking-wide uppercase text-white sm:text-3xl lg:text-4xl">
            Core <span className="gradient-text">Committee</span>
          </h2>
          <div className="h-px flex-1 max-w-[260px] bg-gradient-to-r from-[#d97706]/45 to-transparent" />
        </div>

        <div className="flex flex-col gap-12 lg:gap-[72px]">
          {groups.map((group) => (
            <div key={group.key} className="committee-grid">
              {group.list.map((member, idx) => (
                <MemberCard key={`${group.key}-${idx}-${member.name}`} member={member} />
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
