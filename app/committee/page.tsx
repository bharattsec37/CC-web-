"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Globe, Mail } from "lucide-react";
import { COMMITTEE_MEMBERS } from "@/lib/data";
import SectionHeader from "@/components/shared/SectionHeader";

const INITIALS_COLORS = [
  "#8b5cf6", "#3b82f6", "#06b6d4", "#ec4899", "#f59e0b", "#10b981",
];

function MemberCard({ member, index }: { member: (typeof COMMITTEE_MEMBERS)[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    cardRef.current.style.transform = `perspective(800px) rotateY(${x * 0.04}deg) rotateX(${-y * 0.04}deg)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = "";
  };

  const initials = member.name.split(" ").map((n) => n[0]).join("");
  const color = INITIALS_COLORS[index % INITIALS_COLORS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-card rounded-2xl p-6 tilt-card group"
        style={{ transition: "transform 0.2s ease, box-shadow 0.3s ease" }}
      >
        {/* Avatar */}
        <div className="relative mb-5">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold text-white mb-3"
            style={{ background: `${color}20`, border: `1.5px solid ${color}40` }}
          >
            {initials}
          </div>
          {/* Role badge */}
          <span
            className="absolute -top-1 -right-1 px-2 py-0.5 rounded-lg text-[10px] font-semibold"
            style={{ background: `${color}20`, color, border: `1px solid ${color}30` }}
          >
            {member.role.split(" ")[0]}
          </span>
        </div>

        <h3
          className="text-white font-semibold text-base mb-0.5"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          {member.name}
        </h3>
        <p className="text-text-secondary text-sm mb-0.5">{member.role}</p>
        <p className="text-text-muted text-xs mb-3">
          {member.department} · {member.year}
        </p>
        <p className="text-text-secondary text-xs leading-relaxed mb-4 line-clamp-2">
          {member.bio}
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-2">
          <a
            href={member.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="w-7 h-7 glass-light rounded-lg flex items-center justify-center text-text-muted hover:text-white transition-colors"
            data-cursor-hover
          >
            <MessageCircle size={12} />
          </a>
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-7 h-7 glass-light rounded-lg flex items-center justify-center text-text-muted hover:text-white transition-colors"
            data-cursor-hover
          >
            <Globe size={12} />
          </a>
          <a
            href={`mailto:${member.email}`}
            className="w-7 h-7 glass-light rounded-lg flex items-center justify-center text-text-muted hover:text-white transition-colors"
            data-cursor-hover
          >
            <Mail size={12} />
          </a>
        </div>

        {/* Bottom accent */}
        <div
          className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity rounded-b-2xl"
          style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
        />
      </div>
    </motion.div>
  );
}

export default function CommitteePage() {
  const leads = COMMITTEE_MEMBERS.slice(0, 2);
  const rest = COMMITTEE_MEMBERS.slice(2);

  return (
    <div className="min-h-screen pt-20">
      <div className="section-padding py-16 max-w-6xl mx-auto">
        <SectionHeader
          badge="Meet the Team"
          title="The People Behind"
          titleHighlight="the Magic"
          description="Passionate students dedicated to making every event unforgettable."
        />

        {/* Leads */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto mb-6">
          {leads.map((member, i) => (
            <MemberCard key={member.id} member={member} index={i} />
          ))}
        </div>

        {/* Rest of team */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {rest.map((member, i) => (
            <MemberCard key={member.id} member={member} index={i + 2} />
          ))}
        </div>

      </div>
    </div>
  );
}
