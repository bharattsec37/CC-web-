"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GALLERY_ITEMS } from "@/lib/data";
import SectionHeader from "@/components/shared/SectionHeader";
import { cn } from "@/lib/utils";

const GRADIENT_PAIRS = [
  ["#8b5cf6", "#3b82f6"],
  ["#3b82f6", "#06b6d4"],
  ["#06b6d4", "#10b981"],
  ["#ec4899", "#8b5cf6"],
  ["#f59e0b", "#ec4899"],
  ["#10b981", "#3b82f6"],
];

function GalleryCard({
  item,
  index,
}: {
  item: (typeof GALLERY_ITEMS)[0];
  index: number;
}) {
  const [c1, c2] = GRADIENT_PAIRS[index % GRADIENT_PAIRS.length];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ delay: index * 0.07, duration: 0.5 }}
      className="masonry-item group relative rounded-2xl overflow-hidden cursor-pointer"
      style={{ height: item.height }}
      whileHover={{ scale: 1.02 }}
      data-cursor-hover
    >
      {/* Animated Background */}
      <div
        className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
        style={{
          background: `linear-gradient(135deg, ${c1}30, ${c2}20, #0a0a0a)`,
        }}
      >
        {item.image && (
          <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
        )}
      </div>

      {!item.image && (
        <>
          {/* Pattern */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="rounded-full opacity-20 transition-all duration-500 group-hover:opacity-30"
              style={{
                width: item.height * 0.6,
                height: item.height * 0.6,
                background: `radial-gradient(circle, ${c1} 0%, transparent 70%)`,
              }}
            />
          </div>

          {/* Grid Pattern Overlay */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 20px, rgba(255,255,255,0.1) 20px, rgba(255,255,255,0.1) 21px), repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(255,255,255,0.1) 20px, rgba(255,255,255,0.1) 21px)`,
            }}
          />
        </>
      )}

      {/* Category label */}
      <div className="absolute top-3 left-3">
        <span
          className="px-2.5 py-1 rounded-lg text-xs font-medium"
          style={{
            background: `${c1}20`,
            color: c1,
            border: `1px solid ${c1}30`,
          }}
        >
          {item.category}
        </span>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <div>
          <p
            className="text-white font-semibold text-sm"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            {item.title}
          </p>
          <p className="text-text-secondary text-xs mt-0.5">{item.category}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function GalleryPreview() {
  const preview = GALLERY_ITEMS.slice(0, 6);

  return (
    <section className="section-py section-padding relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <SectionHeader
            badge="Gallery"
            title="Moments That"
            titleHighlight="Matter."
            align="left"
          />
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link href="/gallery" data-cursor-hover>
              <button className="btn-ghost flex items-center gap-2 text-sm flex-shrink-0">
                View Full Gallery
                <ArrowRight size={14} />
              </button>
            </Link>
          </motion.div>
        </div>

        <div className="masonry-grid">
          {preview.map((item, i) => (
            <GalleryCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
