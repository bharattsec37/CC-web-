"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, MapPin, Users, ArrowRight, Clock } from "lucide-react";
import { EVENTS } from "@/lib/data";
import { formatDate, getCountdown } from "@/lib/utils";
import SectionHeader from "@/components/shared/SectionHeader";

function CountdownBadge({ date }: { date: string }) {
  const [time, setTime] = useState(getCountdown(date));

  useEffect(() => {
    const interval = setInterval(() => setTime(getCountdown(date)), 1000);
    return () => clearInterval(interval);
  }, [date]);

  return (
    <div className="flex items-center gap-1.5 text-xs text-text-secondary">
      <Clock size={11} className="text-accent-purple" />
      <span className="font-mono">
        {time.days}d {String(time.hours).padStart(2, "0")}h{" "}
        {String(time.minutes).padStart(2, "0")}m
      </span>
    </div>
  );
}

function EventCard({ event, index }: { event: (typeof EVENTS)[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    cardRef.current.style.transform = `perspective(1000px) rotateY(${x * 0.03}deg) rotateX(${-y * 0.03}deg) translateZ(10px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ delay: index * 0.12, duration: 0.6 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glass-card rounded-2xl overflow-hidden tilt-card cursor-pointer group h-full"
        style={{ transition: "transform 0.2s ease, box-shadow 0.3s ease" }}
      >
        {/* Image Placeholder */}
        <div
          className="relative h-44 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${event.color}20 0%, #0a0a0a 100%)`,
          }}
        >
          {event.image ? (
            <img src={event.image} alt={event.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <>
              {/* Animated pattern */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-32 h-32 rounded-full opacity-20"
                  style={{
                    background: `radial-gradient(circle, ${event.color} 0%, transparent 70%)`,
                    animation: "pulse-glow 2s ease-in-out infinite",
                  }}
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span
                  className="text-6xl font-bold opacity-10"
                  style={{
                    fontFamily: "Space Grotesk, sans-serif",
                    color: event.color,
                  }}
                >
                  {event.category[0]}
                </span>
              </div>
            </>
          )}

          {/* Top tags */}
          <div className="absolute top-3 left-3 flex gap-2">
            <span
              className="px-2.5 py-1 rounded-lg text-xs font-medium"
              style={{
                background: `${event.color}20`,
                color: event.color,
                border: `1px solid ${event.color}30`,
              }}
            >
              {event.category}
            </span>
            {event.featured && (
              <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/10 text-white border border-white/10">
                ⭐ Featured
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3
            className="text-white font-semibold text-lg mb-1 leading-tight group-hover:gradient-text transition-all duration-300"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            {event.title}
          </h3>
          <p className="text-text-muted text-xs mb-3">{event.tagline}</p>
          <p className="text-text-secondary text-sm leading-relaxed mb-4 line-clamp-2">
            {event.description}
          </p>

          {/* Meta */}
          <div className="flex flex-col gap-2 mb-4 text-xs text-text-secondary">
            <div className="flex items-center gap-1.5">
              <Calendar size={12} className="text-accent-purple" />
              <span>{formatDate(event.date)} · {event.time}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin size={12} className="text-accent-blue" />
              <span>{event.venue}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users size={12} className="text-accent-cyan" />
              <span>
                {event.registered}/{event.capacity} registered
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full h-1 bg-white/5 rounded-full mb-4 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: event.color }}
              initial={{ width: 0 }}
              whileInView={{
                width: `${Math.round((event.registered / event.capacity) * 100)}%`,
              }}
              transition={{ duration: 1, delay: 0.3 }}
              viewport={{ once: true }}
            />
          </div>

          <div className="flex items-center justify-between mt-6">
            <CountdownBadge date={event.date} />
            <Link href={`/events`} data-cursor-hover>
              <button className="text-xs font-semibold text-text-secondary hover:text-white transition-colors">
                View Details &rarr;
              </button>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function EventsPreview() {
  const featured = EVENTS.slice(0, 3);

  return (
    <section className="section-py section-padding relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-16">
          <SectionHeader
            badge="Upcoming"
            title="Events That"
            titleHighlight="Ignite."
            align="left"
          />
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link href="/events" data-cursor-hover>
              <button className="btn-ghost flex items-center gap-2 text-sm flex-shrink-0">
                View All Events
                <ArrowRight size={14} />
              </button>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
