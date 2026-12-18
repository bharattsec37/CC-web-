"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Zap,
  Music,
  Star,
  Mic,
  Camera,
  Palette,
  Film,
  Headphones,
  Trophy,
  Flame,
  PartyPopper,
  Disc3,
  Drama,
} from "lucide-react";

const PARTICLE_COUNT = 85;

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
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      opacity: number;
    }[] = [];

    const colors = ["#8b5cf6", "#3b82f6", "#06b6d4", "#ec4899", "#f59e0b", "#dc2626"];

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
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        size: Math.random() * 2.2 + 0.6,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.55 + 0.15,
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
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = "#8b5cf6";
            ctx.globalAlpha = 0.06 * (1 - dist / 130);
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
      style={{ opacity: 0.75 }}
    />
  );
}

// ─── Floating Icons ─────────────────────────────────
const FLOATING_ICONS = [
  { Icon: Music, x: "8%", y: "20%", delay: 0, color: "#8b5cf6", size: 42, iconSize: 17, mobile: true },
  { Icon: Star, x: "86%", y: "18%", delay: 0.8, color: "#3b82f6", size: 40, iconSize: 16, mobile: true },
  { Icon: Sparkles, x: "90%", y: "72%", delay: 1.6, color: "#06b6d4", size: 42, iconSize: 17, mobile: true },
  { Icon: Zap, x: "6%", y: "76%", delay: 0.4, color: "#ec4899", size: 40, iconSize: 16, mobile: true },
  { Icon: Drama, x: "22%", y: "34%", delay: 1.2, color: "#f59e0b", size: 46, iconSize: 19, mobile: true },
  { Icon: Mic, x: "72%", y: "30%", delay: 0.6, color: "#dc2626", size: 44, iconSize: 18, mobile: true },
  { Icon: Palette, x: "16%", y: "58%", delay: 1.9, color: "#10b981", size: 42, iconSize: 17, mobile: true },
  { Icon: Camera, x: "78%", y: "54%", delay: 1.4, color: "#a855f7", size: 44, iconSize: 18, mobile: true },
  { Icon: Headphones, x: "48%", y: "24%", delay: 0.9, color: "#06b6d4", size: 44, iconSize: 18, mobile: false },
  { Icon: PartyPopper, x: "36%", y: "74%", delay: 2.1, color: "#f59e0b", size: 46, iconSize: 19, mobile: true },
  { Icon: Disc3, x: "56%", y: "66%", delay: 1.1, color: "#ec4899", size: 42, iconSize: 17, mobile: false },
  { Icon: Film, x: "34%", y: "48%", delay: 1.7, color: "#3b82f6", size: 40, iconSize: 16, mobile: false },
  { Icon: Trophy, x: "62%", y: "44%", delay: 0.3, color: "#fcd34d", size: 44, iconSize: 18, mobile: false },
  { Icon: Flame, x: "24%", y: "84%", delay: 1.5, color: "#ef4444", size: 38, iconSize: 16, mobile: false },
];

function FloatingIcons() {
  return (
    <>
      {FLOATING_ICONS.map(({ Icon, x, y, delay, color, size, iconSize, mobile }, i) => (
        <motion.div
          key={i}
          className={`absolute ${mobile ? "flex" : "hidden md:flex"} items-center justify-center glass rounded-2xl cursor-pointer`}
          style={{
            left: x,
            top: y,
            width: size,
            height: size,
            border: `1px solid ${color}35`,
            boxShadow: `0 0 20px ${color}20`,
          }}
          animate={{
            y: [0, -14 - (i % 3) * 4, 0],
            x: [0, i % 2 === 0 ? 6 : -6, 0],
            rotate: [0, 6, -6, 0],
          }}
          transition={{
            duration: 5 + (i % 4),
            repeat: Infinity,
            ease: "easeInOut",
            delay,
          }}
          whileHover={{ scale: 1.22, rotate: 0 }}
          data-cursor-hover
        >
          <Icon size={iconSize} style={{ color }} />
        </motion.div>
      ))}
    </>
  );
}

// ─── HERO SECTION ───────────────────────────────────
export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen overflow-hidden pt-20"
      style={{ background: "radial-gradient(ellipse at top, #2a0808 0%, #0c0202 60%)" }}
    >
      <ParticleBackground />
      <FloatingIcons />
    </section>
  );
}
