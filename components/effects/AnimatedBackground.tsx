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

const DESKTOP_PARTICLES = 75;
const PHONE_PARTICLES = 28;

// ─── Particle Canvas ───────────────────────────────
function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isPhone = window.innerWidth < 768;
    const count = isPhone ? PHONE_PARTICLES : DESKTOP_PARTICLES;

    let animFrame = 0;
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

    for (let i = 0; i < count; i++) {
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

    const drawFrame = (move: boolean) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        if (move) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = canvas.width;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          if (p.y > canvas.height) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Draw connections (skip on phone for speed)
      if (!isPhone) {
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
      }
    };

    if (reducedMotion) {
      drawFrame(false);
    } else {
      const loop = () => {
        drawFrame(true);
        animFrame = requestAnimationFrame(loop);
      };
      loop();
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (animFrame) cancelAnimationFrame(animFrame);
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

// ─── 14 Floating 3D Icons ───────────────────────────
// Distributed across all empty areas of the viewport (top, upper-mid, mid, lower-mid, bottom):
// - Left & right side gutters from top to bottom (visible as you scroll past every section)
// - Open pockets (like the empty space next to the 3 cards of 2026-27, section gaps, and incomplete rows)
// Because the layer sits at z-0 behind z-10 solid/glass cards & the full-width hero photo,
// icons naturally float only in the uncovered empty space and roam smoothly in 3D space.
type IconSpec = {
  Icon: typeof Music;
  side?: "left" | "right";
  x?: string;
  y: string;
  delay: number;
  duration: number;
  driftX: number;
  driftY: number;
  depthScale: [number, number];
  tiltX: number;
  tiltY: number;
  spinZ: number;
  color: string;
  size: number;
  iconSize: number;
  mobile: boolean;
};

const FLOATING_ICONS: IconSpec[] = [
  // Left side gutter — top to bottom (5 icons)
  {
    Icon: Music, side: "left", y: "18%", delay: 0, duration: 8,
    driftX: 6, driftY: -22, depthScale: [0.92, 1.14], tiltX: 22, tiltY: -26, spinZ: 10,
    color: "#8b5cf6", size: 36, iconSize: 16, mobile: false,
  },
  {
    Icon: Drama, side: "left", y: "36%", delay: 1.1, duration: 9,
    driftX: -5, driftY: 20, depthScale: [1.1, 0.9], tiltX: -20, tiltY: 24, spinZ: -12,
    color: "#f59e0b", size: 36, iconSize: 16, mobile: false,
  },
  {
    Icon: Palette, side: "left", y: "55%", delay: 2.0, duration: 7.5,
    driftX: 7, driftY: -18, depthScale: [0.94, 1.12], tiltX: 24, tiltY: 20, spinZ: 9,
    color: "#10b981", size: 36, iconSize: 16, mobile: false,
  },
  {
    Icon: Flame, side: "left", y: "73%", delay: 0.6, duration: 8.5,
    driftX: -6, driftY: 22, depthScale: [1.08, 0.92], tiltX: -22, tiltY: -22, spinZ: -10,
    color: "#ef4444", size: 36, iconSize: 16, mobile: false,
  },
  {
    Icon: Zap, x: "6%", y: "89%", delay: 0.4, duration: 7,
    driftX: 14, driftY: -20, depthScale: [0.9, 1.15], tiltX: 20, tiltY: -24, spinZ: 12,
    color: "#ec4899", size: 36, iconSize: 16, mobile: true,
  },

  // Right side gutter — top to bottom (5 icons)
  {
    Icon: Star, side: "right", y: "19%", delay: 0.7, duration: 8.5,
    driftX: -6, driftY: 20, depthScale: [0.92, 1.14], tiltX: -22, tiltY: 26, spinZ: -11,
    color: "#3b82f6", size: 36, iconSize: 16, mobile: false,
  },
  {
    Icon: Mic, side: "right", y: "38%", delay: 1.5, duration: 7.8,
    driftX: 5, driftY: -22, depthScale: [1.12, 0.9], tiltX: 24, tiltY: -20, spinZ: 10,
    color: "#dc2626", size: 36, iconSize: 16, mobile: false,
  },
  {
    Icon: Camera, side: "right", y: "57%", delay: 0.3, duration: 9.2,
    driftX: -7, driftY: 18, depthScale: [0.94, 1.12], tiltX: -18, tiltY: -25, spinZ: -9,
    color: "#a855f7", size: 36, iconSize: 16, mobile: false,
  },
  {
    Icon: Trophy, side: "right", y: "75%", delay: 1.8, duration: 8.2,
    driftX: 6, driftY: -20, depthScale: [1.1, 0.92], tiltX: 22, tiltY: 22, spinZ: 11,
    color: "#fcd34d", size: 36, iconSize: 16, mobile: false,
  },
  {
    Icon: Sparkles, x: "88%", y: "88%", delay: 1.3, duration: 7.4,
    driftX: -14, driftY: -20, depthScale: [0.9, 1.15], tiltX: -20, tiltY: 24, spinZ: -12,
    color: "#06b6d4", size: 36, iconSize: 16, mobile: true,
  },

  // Open interior & section-gap pockets across upper-mid, mid, and lower spaces (4 icons -> total 14)
  {
    Icon: Headphones, x: "72%", y: "27%", delay: 0.9, duration: 10,
    driftX: 22, driftY: -24, depthScale: [0.88, 1.16], tiltX: 25, tiltY: -28, spinZ: 14,
    color: "#06b6d4", size: 40, iconSize: 17, mobile: true,
  },
  {
    Icon: Disc3, x: "83%", y: "47%", delay: 1.7, duration: 9.5,
    driftX: -20, driftY: 24, depthScale: [1.14, 0.88], tiltX: -24, tiltY: 26, spinZ: -14,
    color: "#ec4899", size: 38, iconSize: 16, mobile: false,
  },
  {
    Icon: PartyPopper, x: "24%", y: "82%", delay: 2.1, duration: 8.8,
    driftX: 18, driftY: -22, depthScale: [0.9, 1.14], tiltX: 22, tiltY: 24, spinZ: 12,
    color: "#f59e0b", size: 38, iconSize: 16, mobile: true,
  },
  {
    Icon: Film, x: "56%", y: "86%", delay: 1.4, duration: 9.4,
    driftX: -20, driftY: -20, depthScale: [1.12, 0.9], tiltX: -22, tiltY: -24, spinZ: -11,
    color: "#3b82f6", size: 38, iconSize: 16, mobile: true,
  },
];

function FloatingIcons() {
  return (
    <div className="absolute inset-0" style={{ perspective: "900px" }}>
      {FLOATING_ICONS.map(
        (
          {
            Icon,
            side,
            x,
            y,
            delay,
            duration,
            driftX,
            driftY,
            depthScale,
            tiltX,
            tiltY,
            spinZ,
            color,
            size,
            iconSize,
            mobile,
          },
          i
        ) => {
          const visClass = mobile ? "flex" : "hidden lg:flex";
          const posStyle =
            side === "left"
              ? { left: "max(6px, calc((100vw - 1920px) / 4))" }
              : side === "right"
                ? { right: "max(6px, calc((100vw - 1920px) / 4))" }
                : { left: x };

          return (
            <motion.div
              key={i}
              className={`absolute ${visClass} items-center justify-center glass rounded-2xl`}
              style={{
                ...posStyle,
                top: y,
                width: size,
                height: size,
                transformStyle: "preserve-3d",
                border: `1px solid ${color}45`,
                boxShadow: `0 10px 26px rgba(0,0,0,0.45), 0 0 22px ${color}28, inset 0 1px 0 rgba(255,255,255,0.18)`,
              }}
              animate={{
                x: [0, driftX, -driftX * 0.6, 0],
                y: [0, driftY, -driftY * 0.5, 0],
                scale: [depthScale[0], depthScale[1], depthScale[0]],
                rotateX: [0, tiltX, -tiltX * 0.7, 0],
                rotateY: [0, tiltY, -tiltY * 0.7, 0],
                rotateZ: [0, spinZ, -spinZ * 0.6, 0],
              }}
              transition={{
                duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay,
              }}
            >
              <Icon
                size={iconSize}
                style={{
                  color,
                  filter: `drop-shadow(0 0 8px ${color}80)`,
                }}
              />
            </motion.div>
          );
        }
      )}
    </div>
  );
}

// ─── ANIMATED BACKGROUND ────────────────────────────
// Fixed to the screen and behind everything. Page content scrolls over it.
// "fixed" means it never makes the page taller.
export default function AnimatedBackground() {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      style={{ background: "radial-gradient(ellipse at top, #2a0808 0%, #0c0202 60%)" }}
      aria-hidden
    >
      <ParticleBackground />
      <FloatingIcons />
    </div>
  );
}
