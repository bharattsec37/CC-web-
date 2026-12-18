"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  Clock,
  Users,
  ChevronDown,
  Sparkles,
  Zap,
  Music,
  Star,
} from "lucide-react";
import { getTimeOfDay, getTimeEmoji, getCountdown } from "@/lib/utils";
import { NEXT_EVENT } from "@/lib/data";

const PARTICLE_COUNT = 60;

// ─── Particle Canvas ───────────────────────────────
function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    const particles: {
      x: number; y: number; vx: number; vy: number;
      size: number; color: string; opacity: number;
    }[] = [];

    const colors = ["#8b5cf6", "#3b82f6", "#06b6d4", "#ec4899"];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = "#8b5cf6";
            ctx.globalAlpha = 0.05 * (1 - dist / 120);
            ctx.lineWidth = 0.5;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }
      animFrame = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas z-0"
      style={{ opacity: 0.7 }}
    />
  );
}

// ─── Countdown Timer ───────────────────────────────
function HeroCountdown({ targetDate }: { targetDate: string }) {
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState(getCountdown(targetDate));

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setTime(getCountdown(targetDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Mins", value: time.minutes },
    { label: "Secs", value: time.seconds },
  ];

  if (!mounted) return null;

  return (
    <div className="flex items-center gap-3">
      {units.map((unit, i) => (
        <div key={unit.label} className="flex items-center gap-3">
          <div className="text-center">
            <div className="glass rounded-xl px-3 py-2 min-w-[52px]">
              <motion.span
                key={unit.value}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="block text-xl font-bold text-white font-mono"
                style={{ fontFamily: "JetBrains Mono, monospace" }}
              >
                {String(unit.value).padStart(2, "0")}
              </motion.span>
              <span className="text-[9px] text-text-muted uppercase tracking-wider">
                {unit.label}
              </span>
            </div>
          </div>
          {i < 3 && (
            <span className="text-text-muted text-lg font-bold mb-3">:</span>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Live Stats Bar ─────────────────────────────────
function LiveStatsBar() {
  const [mounted, setMounted] = useState(false);
  const [visitors, setVisitors] = useState(1247);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    setMounted(true);
    const t = setInterval(() => setTime(new Date()), 1000);
    const v = setInterval(() => {
      setVisitors((prev) => prev + Math.floor(Math.random() * 3 - 1));
    }, 3000);
    return () => { clearInterval(t); clearInterval(v); };
  }, []);

  const timeStr = time.toLocaleTimeString("en-IN", {
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  });
  const dateStr = time.toLocaleDateString("en-IN", {
    weekday: "short", day: "numeric", month: "short", year: "numeric",
  });

  if (!mounted) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-text-secondary mb-8"
    >
      <div className="flex items-center gap-1.5">
        <span>{getTimeEmoji()}</span>
        <span className="font-medium text-white">{getTimeOfDay()}, TSEC!</span>
      </div>
      <div className="w-px h-3 bg-white/10 hidden sm:block" />
      <div className="flex items-center gap-1.5">
        <Calendar size={12} className="text-accent-blue" />
        <span>{dateStr}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <Clock size={12} className="text-accent-cyan" />
        <span className="font-mono">{timeStr}</span>
      </div>
      <div className="w-px h-3 bg-white/10 hidden sm:block" />
      <div className="flex items-center gap-1.5">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
        </span>
        <span>
          <span className="text-white font-medium">{visitors.toLocaleString()}</span>{" "}
          live visitors
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <Zap size={12} className="text-accent-purple" />
        <span>
          <span className="text-white font-medium">3</span> events this month
        </span>
      </div>
    </motion.div>
  );
}

// ─── Floating Icons ─────────────────────────────────
function FloatingIcons() {
  const icons = [
    { Icon: Music, x: "10%", y: "20%", delay: 0, color: "#8b5cf6" },
    { Icon: Star, x: "85%", y: "15%", delay: 1, color: "#3b82f6" },
    { Icon: Sparkles, x: "90%", y: "70%", delay: 2, color: "#06b6d4" },
    { Icon: Zap, x: "5%", y: "75%", delay: 0.5, color: "#ec4899" },
  ];

  return (
    <>
      {icons.map(({ Icon, x, y, delay, color }, i) => (
        <motion.div
          key={i}
          className="absolute hidden lg:flex items-center justify-center w-10 h-10 glass rounded-2xl"
          style={{ left: x, top: y }}
          animate={{ y: [0, -12, 0], rotate: [0, 5, -5, 0] }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay,
          }}
        >
          <Icon size={16} style={{ color }} />
        </motion.div>
      ))}
    </>
  );
}

// ─── Spotlight ──────────────────────────────────────
function Spotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (spotlightRef.current) {
        spotlightRef.current.style.setProperty("--x", `${e.clientX}px`);
        spotlightRef.current.style.setProperty("--y", `${e.clientY}px`);
      }
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return <div ref={spotlightRef} className="spotlight z-10" />;
}

// ─── HERO SECTION ───────────────────────────────────
export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20"
      style={{ background: "radial-gradient(ellipse at top, #2a0808 0%, #0c0202 60%)" }}
    >
      {/* Top Traditional Border Overlay */}
      <div 
        className="absolute top-0 left-0 w-full h-16 sm:h-24 opacity-30 pointer-events-none z-10" 
        style={{
          backgroundImage: "url('/images/border-pattern.png')",
          backgroundRepeat: "repeat-x",
          backgroundSize: "contain",
          backgroundPosition: "top"
        }}
      />
      {/* Bottom Traditional Border Overlay */}
      <div 
        className="absolute bottom-0 left-0 w-full h-16 sm:h-24 opacity-30 pointer-events-none z-10" 
        style={{
          backgroundImage: "url('/images/border-pattern.png')",
          backgroundRepeat: "repeat-x",
          backgroundSize: "contain",
          backgroundPosition: "bottom",
          transform: "rotate(180deg)"
        }}
      />

      {/* Layers */}
      <ParticleBackground />
      <Spotlight />
      <FloatingIcons />

      {/* Gradient rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="absolute w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            border: "1px solid rgba(139, 92, 246, 0.5)",
            animation: "spin 20s linear infinite",
          }}
        />
        <div
          className="absolute w-[800px] h-[800px] rounded-full opacity-5"
          style={{
            border: "1px solid rgba(59, 130, 246, 0.5)",
            animation: "spin 30s linear infinite reverse",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        <LiveStatsBar />

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light border border-white/10 mb-6"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-accent-purple animate-pulse" />
          <span className="text-xs font-medium text-text-secondary uppercase tracking-widest">
            TSEC Cultural Committee 2025–26
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-4 leading-[0.95]"
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            letterSpacing: "-0.03em",
          }}
        >
          TSEC{" "}
          <span className="gradient-text">Cultural</span>
          <br />
          Committee
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="text-base sm:text-lg md:text-xl text-text-secondary max-w-xl mb-8 leading-relaxed"
        >
          Where{" "}
          <span className="text-white font-medium">Innovation</span> Meets{" "}
          <span className="text-white font-medium">Celebration.</span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-12"
        >
          <Link href="#events" data-cursor-hover>
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary flex items-center gap-2 px-7 py-3.5 text-base"
            >
              <Sparkles size={16} />
              Explore Events
              <ArrowRight size={16} />
            </motion.button>
          </Link>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-col items-center gap-4"
        >
          <p className="text-text-muted text-xs uppercase tracking-wider">
            ⏳ Next Event — {NEXT_EVENT.title}
          </p>
          <HeroCountdown targetDate={NEXT_EVENT.date} />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      >
        <span className="text-text-muted text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} className="text-text-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
