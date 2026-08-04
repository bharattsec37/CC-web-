"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Users, CalendarDays, Award, TrendingUp } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";

const STATS = [
  {
    icon: Users,
    value: 4821,
    label: "Students Registered",
    suffix: "+",
    color: "#8b5cf6",
    description: "Across all events",
  },
  {
    icon: CalendarDays,
    value: 28,
    label: "Events This Year",
    suffix: "",
    color: "#3b82f6",
    description: "From workshops to mega fests",
  },
  {
    icon: Award,
    value: 2340,
    label: "Certificates Issued",
    suffix: "+",
    color: "#06b6d4",
    description: "Recognizing every achievement",
  },
  {
    icon: TrendingUp,
    value: 18640,
    label: "Total Attendees",
    suffix: "+",
    color: "#ec4899",
    description: "Lives touched through culture",
  },
];

function CounterStat({ stat, index }: { stat: (typeof STATS)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const step = Math.ceil(stat.value / (duration / 16));
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, stat.value);
      setCount(current);
      if (current >= stat.value) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, stat.value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -4 }}
      className="glass-card rounded-2xl p-6 relative overflow-hidden group"
    >
      {/* Glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${stat.color}08 0%, transparent 60%)`,
        }}
      />

      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
        style={{ background: `${stat.color}15` }}
      >
        <stat.icon size={18} style={{ color: stat.color }} />
      </div>

      <div className="flex items-baseline gap-1 mb-1">
        <span
          className="text-3xl md:text-4xl font-bold"
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            color: stat.color,
          }}
        >
          {count.toLocaleString()}
        </span>
        <span className="text-xl font-bold" style={{ color: stat.color }}>
          {stat.suffix}
        </span>
      </div>

      <p
        className="text-white font-semibold text-sm mb-1"
        style={{ fontFamily: "Space Grotesk, sans-serif" }}
      >
        {stat.label}
      </p>
      <p className="text-text-muted text-xs">{stat.description}</p>

      {/* Bottom border accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 opacity-30"
        style={{ background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)` }}
      />
    </motion.div>
  );
}

// Marquee of logos/sponsors
const MARQUEE_ITEMS = [
  "Freshers' Fiesta", "Nebula Fest", "Euphoria Night",
  "Tandav Dance", "Rangmanch Drama", "Pixel Perfect",
  "Music Night", "Cultural Week", "Art Exhibition",
];

export default function StatsSection() {
  return (
    <section className="section-py section-padding relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="By the Numbers"
          title="Impact That"
          titleHighlight="Speaks."
          description="Numbers don't lie — here's what TSEC Cultural Committee has achieved."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {STATS.map((stat, i) => (
            <CounterStat key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* Marquee */}
        <div className="relative overflow-hidden py-4 border-y border-white/5">
          <div className="flex gap-12 animate-marquee whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span key={i} className="flex items-center gap-3 text-text-muted text-sm">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    background: ["#8b5cf6", "#3b82f6", "#06b6d4", "#ec4899"][i % 4],
                  }}
                />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
