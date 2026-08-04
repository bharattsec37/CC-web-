"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, Grid3X3, LayoutGrid } from "lucide-react";
import { GALLERY_ITEMS } from "@/lib/data";
import SectionHeader from "@/components/shared/SectionHeader";

const CATEGORIES = ["All", "Events", "Music", "Fest", "Dance", "Drama", "Photography"];

const GRADIENT_PAIRS = [
  ["#8b5cf6", "#3b82f6"],
  ["#3b82f6", "#06b6d4"],
  ["#06b6d4", "#10b981"],
  ["#ec4899", "#8b5cf6"],
  ["#f59e0b", "#ec4899"],
  ["#10b981", "#3b82f6"],
  ["#8b5cf6", "#ec4899"],
  ["#3b82f6", "#f59e0b"],
  ["#06b6d4", "#8b5cf6"],
  ["#ec4899", "#06b6d4"],
  ["#f59e0b", "#3b82f6"],
  ["#10b981", "#ec4899"],
];

function Lightbox({
  item,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  item: (typeof GALLERY_ITEMS)[0];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const [c1, c2] = GRADIENT_PAIRS[index % GRADIENT_PAIRS.length];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(20px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 20 }}
        className="relative w-full max-w-3xl rounded-2xl overflow-hidden"
        style={{ border: "1px solid rgba(255,255,255,0.08)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Main image area */}
        <div
          className="relative w-full h-80 md:h-[500px] flex items-center justify-center"
          style={{ background: `linear-gradient(135deg, ${c1}30, ${c2}20, #0a0a0a)` }}
        >
          {item.image ? (
            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
          ) : (
            <>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full opacity-20" style={{ background: `radial-gradient(circle, ${c1}, transparent 70%)` }} />
              </div>
              <span className="relative z-10 text-9xl font-bold opacity-10" style={{ fontFamily: "Space Grotesk", color: c1 }}>
                {item.category[0]}
              </span>
            </>
          )}
        </div>

        {/* Info */}
        <div className="p-5 glass">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white font-semibold text-lg" style={{ fontFamily: "Space Grotesk" }}>{item.title}</h3>
              <span className="text-xs px-2 py-0.5 rounded-lg mt-1 inline-block" style={{ background: `${c1}20`, color: c1 }}>{item.category}</span>
            </div>
            <button onClick={onClose} className="text-text-muted hover:text-white transition-colors" data-cursor-hover>
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Prev/Next */}
        <button
          onClick={onPrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 glass-light rounded-xl flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          data-cursor-hover
        >
          ‹
        </button>
        <button
          onClick={onNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 glass-light rounded-xl flex items-center justify-center text-white hover:bg-white/10 transition-colors"
          data-cursor-hover
        >
          ›
        </button>
      </motion.div>
    </motion.div>
  );
}

function GalleryCard({
  item,
  index,
  onClick,
}: {
  item: (typeof GALLERY_ITEMS)[0];
  index: number;
  onClick: () => void;
}) {
  const [c1, c2] = GRADIENT_PAIRS[index % GRADIENT_PAIRS.length];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="masonry-item group relative rounded-2xl overflow-hidden cursor-pointer"
      style={{ height: item.height }}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      data-cursor-hover
    >
      <div
        className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
        style={{ background: `linear-gradient(135deg, ${c1}30, ${c2}20, #0a0a0a)` }}
      >
        {item.image && (
          <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
        )}
      </div>
      
      {!item.image && (
        <>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-500"
              style={{ width: item.height * 0.55, height: item.height * 0.55, background: `radial-gradient(circle, ${c1}, transparent 70%)` }} />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl font-bold opacity-10" style={{ fontFamily: "Space Grotesk", color: c1 }}>
              {item.category[0]}
            </span>
          </div>
        </>
      )}

      {/* Category */}
      <div className="absolute top-3 left-3">
        <span className="px-2.5 py-1 rounded-lg text-xs font-medium" style={{ background: `${c1}25`, color: c1, border: `1px solid ${c1}35` }}>
          {item.category}
        </span>
      </div>

      {/* Zoom icon */}
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-8 h-8 glass rounded-xl flex items-center justify-center">
          <ZoomIn size={14} className="text-white" />
        </div>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <p className="text-white font-semibold text-sm" style={{ fontFamily: "Space Grotesk" }}>{item.title}</p>
      </div>
    </motion.div>
  );
}

export default function GalleryPage() {
  const [category, setCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = GALLERY_ITEMS.filter((item) =>
    category === "All" || item.category === category
  );

  return (
    <div className="min-h-screen pt-20">
      <div className="section-padding py-16 max-w-7xl mx-auto">
        <SectionHeader
          badge="Gallery"
          title="Captured"
          titleHighlight="Moments"
          description="Every event, every emotion, every memory — preserved forever."
        />

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-10">
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setCategory(cat)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                category === cat ? "bg-accent-purple text-white" : "glass-light text-text-secondary hover:text-white"
              }`}
              data-cursor-hover
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Count */}
        <p className="text-text-muted text-sm mb-6">
          <span className="text-white font-medium">{filtered.length}</span> items
        </p>

        {/* Masonry */}
        <AnimatePresence mode="wait">
          <motion.div
            key={category}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="masonry-grid"
          >
            {filtered.map((item, i) => (
              <GalleryCard
                key={item.id}
                item={item}
                index={i}
                onClick={() => setLightboxIndex(i)}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            item={filtered[lightboxIndex]}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onPrev={() => setLightboxIndex((prev) => prev !== null ? (prev - 1 + filtered.length) % filtered.length : 0)}
            onNext={() => setLightboxIndex((prev) => prev !== null ? (prev + 1) % filtered.length : 0)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
