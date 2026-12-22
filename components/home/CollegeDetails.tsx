"use client";

import Link from "next/link";
import { ExternalLink, Mail, MapPin, Phone, Smartphone } from "lucide-react";
import Container from "@/components/layout/Container";
import { useContent } from "@/lib/content";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YoutubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function instagramHandle(url: string): string {
  const m = /instagram\.com\/([^/?#]+)/i.exec(url);
  return m && m[1] ? `@${m[1]}` : "Instagram";
}

// Short display for 2nd/3rd landlines sharing 022- prefix, matching TSEC site ("022-28543540 / 28542481 / 28547707")
function displayLandline(phone: string, index: number): string {
  if (index > 0 && phone.startsWith("022-")) return phone.slice(4);
  return phone;
}

export default function CollegeDetails() {
  const { content, loading } = useContent();

  if (loading) {
    return (
      <footer aria-label="College details" className="w-full pb-6 lg:pb-8">
        <Container>
          <div className="glass-card rounded-2xl p-6 sm:p-8 lg:p-10 backdrop-blur-[12px]">
            <div className="h-7 w-72 max-w-full animate-pulse rounded bg-white/10" />
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="h-32 animate-pulse rounded bg-white/5" />
              <div className="h-32 animate-pulse rounded bg-white/5" />
            </div>
          </div>
        </Container>
      </footer>
    );
  }

  const college = content?.college;
  if (!college) {
    return (
      <footer aria-label="College details" className="w-full pb-6 lg:pb-8">
        <Container>
          <div className="glass-card rounded-2xl px-6 py-4 backdrop-blur-[12px] flex justify-end">
            <Link
              href="/guide"
              className="text-xs text-[var(--text-muted)] underline-offset-4 transition hover:text-[#fcd34d] hover:underline"
            >
              Update guide
            </Link>
          </div>
        </Container>
      </footer>
    );
  }

  const socials = [
    { key: "facebook", url: college.facebook, label: "TSEC Facebook", Icon: FacebookIcon },
    { key: "instagram", url: college.instagram, label: "TSEC Official Instagram (@tsecmumbai)", Icon: InstagramIcon },
    { key: "youtube", url: college.youtube, label: "TSEC YouTube", Icon: YoutubeIcon },
    { key: "linkedin", url: college.linkedin, label: "TSEC LinkedIn", Icon: LinkedinIcon },
  ].filter((s) => Boolean(s.url));

  const hasCultural = Boolean(college.culturalEmail || college.culturalInstagram);
  const hasMapSide = Boolean(college.mapEmbed || college.mapLink || college.coordinates);

  return (
    <footer aria-label="College details" className="w-full pb-6 lg:pb-8">
      <Container>
        <div className="glass-card rounded-2xl p-6 sm:p-8 lg:p-10 backdrop-blur-[12px]">
          {/* College Heading (clickable if website URL is present) */}
          {college.name && (
            <div className="border-b border-white/10 pb-4">
              {college.website ? (
                <a
                  href={college.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-white transition hover:text-[#fcd34d] sm:text-2xl lg:text-3xl"
                >
                  <span>{college.name}</span>
                  <ExternalLink size={18} className="shrink-0 text-[#d97706]" />
                </a>
              ) : (
                <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl lg:text-3xl">
                  {college.name}
                </h2>
              )}
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
            {/* LEFT COLUMN: Contact + Cultural Committee official links */}
            <div className="space-y-5">
              <div className="space-y-3 text-sm text-[var(--text-secondary)]">
                <h3 className="text-base font-bold uppercase tracking-wider text-white sm:text-lg">
                  Contact
                </h3>

                {/* Address (clickable to Google Maps when mapLink exists) */}
                {college.address && (
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-[#d97706]" />
                    {college.mapLink ? (
                      <a
                        href={college.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="leading-relaxed text-white/90 transition hover:text-[#fcd34d]"
                      >
                        {college.address}
                      </a>
                    ) : (
                      <p className="leading-relaxed text-white/90">{college.address}</p>
                    )}
                  </div>
                )}

                {/* Landline phones */}
                {college.phones.length > 0 && (
                  <div className="flex items-start gap-3">
                    <Phone size={18} className="mt-0.5 shrink-0 text-[#d97706]" />
                    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                      {college.phones.map((phone, i) => (
                        <span key={phone} className="inline-flex items-center gap-1.5">
                          {i > 0 && <span className="text-white/40">/</span>}
                          <a
                            href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                            className="font-medium text-white/90 transition hover:text-[#fcd34d]"
                          >
                            {displayLandline(phone, i)}
                          </a>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Mobile numbers */}
                {college.mobiles.length > 0 && (
                  <div className="flex items-start gap-3">
                    <Smartphone size={18} className="mt-0.5 shrink-0 text-[#d97706]" />
                    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                      {college.mobiles.map((mob, i) => (
                        <span key={mob} className="inline-flex items-center gap-1.5">
                          {i > 0 && <span className="text-white/40">/</span>}
                          <a
                            href={`tel:${mob.replace(/[^+\d]/g, "")}`}
                            className="font-medium text-white/90 transition hover:text-[#fcd34d]"
                          >
                            {mob}
                          </a>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* College official email */}
                {college.email && (
                  <div className="flex items-center gap-3">
                    <Mail size={18} className="shrink-0 text-[#d97706]" />
                    <a
                      href={`mailto:${college.email}`}
                      className="truncate font-medium text-white/90 transition hover:text-[#fcd34d]"
                    >
                      {college.email}
                    </a>
                  </div>
                )}

                {/* College official social circle icons (Facebook, Instagram, YouTube, LinkedIn) */}
                {socials.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {socials.map(({ key, url, label, Icon }) => (
                      <a
                        key={key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        title={label}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#fcd34d] transition hover:border-[#d97706] hover:bg-[#d97706]/20 hover:text-white"
                      >
                        <Icon size={16} />
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Cultural Committee Official Mail & Official Instagram */}
              {hasCultural && (
                <div className="rounded-xl border border-[#d97706]/30 bg-[#d97706]/[0.07] p-4 space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#fcd34d]">
                    Cultural Committee Official
                  </h4>
                  <div className="flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
                    {college.culturalEmail && (
                      <a
                        href={`mailto:${college.culturalEmail}`}
                        className="inline-flex items-center gap-2 font-medium text-white transition hover:text-[#fcd34d]"
                      >
                        <Mail size={16} className="shrink-0 text-[#d97706]" />
                        <span>{college.culturalEmail}</span>
                      </a>
                    )}

                    {college.culturalInstagram && (
                      <a
                        href={college.culturalInstagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-medium text-white transition hover:text-[#fcd34d]"
                      >
                        <span className="text-[#d97706]">
                          <InstagramIcon size={16} />
                        </span>
                        <span>{instagramHandle(college.culturalInstagram)}</span>
                        <ExternalLink size={13} className="opacity-75" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: How to Reach Us (Google Map + Maps link + Coordinates) */}
            {hasMapSide && (
              <div className="flex flex-col justify-between space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-bold uppercase tracking-wider text-white sm:text-lg">
                    How to Reach Us
                  </h3>
                  {college.mapLink && (
                    <a
                      href={college.mapLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#d97706]/40 bg-[#d97706]/12 px-3 py-1 text-xs font-semibold text-[#fcd34d] transition hover:border-[#d97706] hover:bg-[#d97706]/25"
                    >
                      <span>Open in Maps</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>

                {college.mapEmbed && (
                  <div className="overflow-hidden rounded-xl border border-white/15 bg-[#120303]">
                    <iframe
                      title="Thakur Shyamnarayan Engineering College Map"
                      src={college.mapEmbed}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                      className="h-48 w-full border-0 sm:h-52"
                    />
                  </div>
                )}

                {college.coordinates && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-white/85 sm:text-sm">
                    <MapPin size={15} className="shrink-0 text-[#dc2626]" />
                    {college.mapLink ? (
                      <a
                        href={college.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition hover:text-[#fcd34d]"
                      >
                        {college.coordinates}
                      </a>
                    ) : (
                      <span>{college.coordinates}</span>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="mt-6 border-t border-white/10 pt-3 flex justify-end">
            <Link
              href="/guide"
              className="text-xs text-[var(--text-muted)] underline-offset-4 transition hover:text-[#fcd34d] hover:underline"
            >
              Update guide
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
