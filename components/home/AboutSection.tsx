"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Target, Eye, Heart, Users } from "lucide-react";
import SectionHeader from "@/components/shared/SectionHeader";

const TIMELINE = [
  {
    year: "2024",
    title: "A Cultural Revival",
    description: "Re-imagined the college cultural experience with record-breaking attendance and new flagship events.",
    color: "#8b5cf6",
  },
  {
    year: "2025",
    title: "Digital & Scale",
    description: "Launched our digital platform to make event registration seamless, and expanded Goonj to a mega fest.",
    color: "#ec4899",
  },
  {
    year: "2026",
    title: "The Future",
    description: "Setting our sights on making TSEC the undisputed cultural hub of Mumbai engineering colleges.",
    color: "#f59e0b",
  },
];

const VALUES = [
  {
    icon: Target,
    title: "Mission",
    description:
      "To provide every TSEC student with a platform to discover, develop, and showcase their artistic talent.",
    color: "#8b5cf6",
  },
  {
    icon: Eye,
    title: "Vision",
    description:
      "To make TSEC the most culturally vibrant engineering college in Mumbai, where creativity thrives alongside innovation.",
    color: "#3b82f6",
  },
  {
    icon: Heart,
    title: "Values",
    description:
      "Inclusivity, creativity, collaboration, and excellence — we believe every student has a story worth celebrating.",
    color: "#06b6d4",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "4800+ students, 28 events, and a family of committee members united by a shared love for the arts.",
    color: "#ec4899",
  },
];

function TimelineItem({
  item,
  index,
}: {
  item: (typeof TIMELINE)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`relative flex items-start gap-6 md:gap-0 ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`w-full md:w-[45%] ${isLeft ? "md:text-right md:pr-12" : "md:text-left md:pl-12"}`}
      >
        <div
          className={`glass-card rounded-2xl p-5 ${
            isLeft ? "ml-10 md:ml-0" : "ml-10 md:ml-0"
          }`}
        >
          <span
            className="text-xs font-mono font-semibold"
            style={{ color: item.color }}
          >
            {item.year}
          </span>
          <h3
            className="text-white font-semibold text-lg mt-1 mb-2"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            {item.title}
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed">
            {item.description}
          </p>
        </div>
      </motion.div>

      {/* Center Dot */}
      <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-5 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="w-3 h-3 rounded-full border-2 border-background z-10"
          style={{ background: item.color }}
        />
      </div>

      {/* Empty half for opposite side */}
      <div className="hidden md:block w-[45%]" />
    </div>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="section-py section-padding relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          badge="Our Story"
          title="More Than Events."
          titleHighlight=" A Movement."
          description="TSEC Cultural Committee is the heartbeat of campus life."
        />

        {/* Mission / Vision / Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl p-5"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${v.color}15` }}
              >
                <v.icon size={18} style={{ color: v.color }} />
              </div>
              <h3
                className="text-white font-semibold text-base mb-2"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                {v.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {v.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="mb-8">
          <SectionHeader
            badge="Timeline"
            title="Our"
            titleHighlight="Journey"
            description="From humble beginnings to Mumbai's finest college cultural fest."
          />

          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-x-px" />

            <div className="flex flex-col gap-8">
              {TIMELINE.map((item, i) => (
                <TimelineItem key={item.year} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
