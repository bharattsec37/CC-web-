"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Search, Filter, Calendar, MapPin, Users, ArrowRight, Clock, X, SlidersHorizontal,
} from "lucide-react";
import { EVENTS } from "@/lib/data";
import { formatDate, getCountdown } from "@/lib/utils";
import SectionHeader from "@/components/shared/SectionHeader";

const CATEGORIES = ["All", "Cultural", "Music", "Drama", "Dance", "Photography", "Fest"];

function CountdownBadge({ date }: { date: string }) {
  const [time, setTime] = useState(getCountdown(date));
  useEffect(() => {
    const interval = setInterval(() => setTime(getCountdown(date)), 1000);
    return () => clearInterval(interval);
  }, [date]);
  return (
    <span className="flex items-center gap-1 text-xs font-mono text-text-secondary">
      <Clock size={10} className="text-accent-purple" />
      {time.days}d {String(time.hours).padStart(2, "0")}:{String(time.minutes).padStart(2, "0")}
    </span>
  );
}

function EventCard({ event, index }: { event: (typeof EVENTS)[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    cardRef.current.style.transform = `perspective(1000px) rotateY(${x * 0.025}deg) rotateX(${-y * 0.025}deg) translateZ(8px)`;
  };
  const handleMouseLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = "";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-card rounded-2xl overflow-hidden h-full group"
        style={{ transition: "transform 0.2s ease, box-shadow 0.3s ease" }}
      >
        {/* Image area */}
        <div
          className="relative h-48 overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${event.color}20, #0a0a0a)` }}
        >
          {event.image ? (
            <img src={event.image} alt={event.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <>
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="rounded-full opacity-20"
                  style={{ width: 160, height: 160, background: `radial-gradient(circle, ${event.color}, transparent 70%)` }}
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-7xl font-bold opacity-10" style={{ fontFamily: "Space Grotesk, sans-serif", color: event.color }}>
                  {event.category[0]}
                </span>
              </div>
            </>
          )}
          {/* Tags */}
          <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-lg text-xs font-medium" style={{ background: `${event.color}25`, color: event.color, border: `1px solid ${event.color}35` }}>
              {event.category}
            </span>
            {event.featured && <span className="px-2.5 py-1 rounded-lg text-xs font-medium glass text-white">⭐ Featured</span>}
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-white font-bold text-lg mb-0.5" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{event.title}</h3>
          <p className="text-text-muted text-xs mb-3">{event.tagline}</p>
          <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">{event.description}</p>
          
          <div className="flex flex-col gap-1.5 mb-4">
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <Calendar size={11} className="text-accent-purple" /> {formatDate(event.date)} · {event.time}
            </div>
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <MapPin size={11} className="text-accent-blue" /> {event.venue}
            </div>
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <Users size={11} className="text-accent-cyan" /> {event.registered}/{event.capacity} registered
            </div>
          </div>

          {/* Progress */}
          <div className="w-full h-1 bg-white/5 rounded-full mb-4 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: event.color }}
              initial={{ width: 0 }}
              animate={{ width: `${(event.registered / event.capacity) * 100}%` }}
              transition={{ duration: 1, delay: 0.3 + index * 0.08 }}
            />
          </div>

          <div className="flex items-center justify-between">
            <CountdownBadge date={event.date} />
            {event.status === "open" ? (
              <Link href={`/register?event=${event.id}`} data-cursor-hover>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold"
                  style={{ background: `${event.color}20`, color: event.color, border: `1px solid ${event.color}30` }}
                >
                  Register <ArrowRight size={11} />
                </motion.button>
              </Link>
            ) : (
              <span className="px-4 py-2 rounded-xl text-xs font-semibold glass-light text-text-muted">
                {event.status === "closed" ? "Closed" : "Coming Soon"}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function EventsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const featured = EVENTS.find((e) => e.featured);

  const filtered = EVENTS.filter((e) => {
    const matchSearch =
      e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.category.toLowerCase().includes(search.toLowerCase()) ||
      e.venue.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "All" || e.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <div className="section-padding py-16 max-w-6xl mx-auto">
        <SectionHeader
          badge="2025–26 Season"
          title="Upcoming"
          titleHighlight="Events"
          description="From intimate workshops to grand fests — there's something for every passion."
        />

        {/* Featured */}
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden mb-12 relative"
            style={{ background: `linear-gradient(135deg, ${featured.color}15, #111111)`, border: `1px solid ${featured.color}25` }}
          >
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-64 h-64 rounded-full opacity-10" style={{ background: `radial-gradient(circle, ${featured.color}, transparent)` }} />
            </div>
            <div className="relative p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center gap-8">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-lg text-xs font-semibold text-white glass">⭐ Featured Event</span>
                  <span className="px-3 py-1 rounded-lg text-xs font-medium" style={{ color: featured.color, background: `${featured.color}20`, border: `1px solid ${featured.color}30` }}>{featured.category}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{featured.title}</h2>
                <p className="text-text-secondary text-base mb-4">{featured.description}</p>
                <div className="flex flex-wrap gap-4 text-sm text-text-secondary mb-6">
                  <span className="flex items-center gap-1.5"><Calendar size={14} className="text-accent-purple" />{formatDate(featured.date)}</span>
                  <span className="flex items-center gap-1.5"><MapPin size={14} className="text-accent-blue" />{featured.venue}</span>
                  <span className="flex items-center gap-1.5"><Users size={14} className="text-accent-cyan" />{featured.registered.toLocaleString()} registered</span>
                </div>
                {featured.status === "open" ? (
                  <Link href={`/register?event=${featured.id}`} data-cursor-hover>
                    <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="btn-primary flex items-center gap-2">
                      Register Now <ArrowRight size={14} />
                    </motion.button>
                  </Link>
                ) : (
                  <button disabled className="btn-ghost opacity-50 cursor-not-allowed flex items-center gap-2">
                    {featured.status === "closed" ? "Registrations Closed" : "Opening Soon"}
                  </button>
                )}
              </div>
              <div className="text-center">
                <p className="text-text-muted text-xs mb-3 uppercase tracking-wider">Event Countdown</p>
                <CountdownBadge date={featured.date} />
              </div>
            </div>
          </motion.div>
        )}

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              placeholder="Search events..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="form-input pl-10 pr-10"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-white transition-colors">
                <X size={14} />
              </button>
            )}
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setCategory(cat)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className={`flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  category === cat ? "bg-accent-purple text-white" : "glass-light text-text-secondary hover:text-white"
                }`}
                data-cursor-hover
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <p className="text-text-muted text-sm mb-6">
          Showing <span className="text-white font-medium">{filtered.length}</span> events
          {category !== "All" && ` in ${category}`}
          {search && ` matching "${search}"`}
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((event, i) => (
              <EventCard key={event.id} event={event} index={i} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-4xl mb-4">🎭</p>
            <p className="text-white font-semibold text-lg mb-2">No events found</p>
            <p className="text-text-secondary text-sm">Try a different search or category</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
