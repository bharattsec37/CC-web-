"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Same value as in next.config.ts (empty by default)
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 overflow-hidden ${
        scrolled
          ? "border-b border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      }`}
      style={{ height: "var(--navbar-height)" }}
    >
      {/* Animated Background Pattern */}
      <div
        className="absolute inset-0 z-[-1] opacity-[0.15] pointer-events-none"
        style={{
          backgroundImage: `url('${BASE_PATH}/images/nav-bg.jpg')`,
          backgroundRepeat: "repeat-x",
          backgroundSize: "contain",
          animation: "navBgScroll 30s linear infinite",
          mixBlendMode: "screen",
        }}
      />
      {scrolled && <div className="absolute inset-0 z-[-2] glass" />}

      <div className="mx-auto w-full max-w-[1920px] px-4 md:px-8 lg:px-12 h-full flex items-center justify-start gap-3 sm:gap-5 lg:gap-6 relative z-10">
        {/* Logo */}
        <Link href="/" className="flex items-center flex-shrink-0 group" data-cursor-hover>
          <div className="relative w-14 h-14 md:w-20 md:h-20 lg:w-24 lg:h-24 flex-shrink-0">
            <div
              className="absolute inset-0 rounded-full opacity-70 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: "linear-gradient(135deg, #8b5cf6, #3b82f6, #06b6d4)",
              }}
            />
            <div className="absolute inset-[2px] rounded-full overflow-hidden flex items-center justify-center bg-black">
              <img src={`${BASE_PATH}/images/logo.jpg`} alt="TSEC Cultural Committee Logo" width={96} height={96} className="w-full h-full object-cover" />
            </div>
          </div>
        </Link>

        {/* Big Header Title starting right next to logo */}
        <Link
          href="/"
          className="text-left truncate"
          data-cursor-hover
        >
          <span
            className="block text-2xl sm:text-4xl md:text-5xl lg:text-[64px] xl:text-[72px] font-bold tracking-wide sm:tracking-[0.06em] uppercase text-white leading-none"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Cultural <span className="gradient-text">Committee</span>
          </span>
        </Link>
      </div>
    </motion.nav>
  );
}
