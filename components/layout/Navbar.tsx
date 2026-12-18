"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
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
          backgroundImage: "url('/images/nav-bg.jpg')",
          backgroundRepeat: "repeat-x",
          backgroundSize: "contain",
          animation: "navBgScroll 30s linear infinite",
          mixBlendMode: "screen",
        }}
      />
      {scrolled && <div className="absolute inset-0 z-[-2] glass" />}

      <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-start gap-4 sm:gap-5 relative z-10">
        {/* Logo */}
        <Link href="/" className="flex items-center flex-shrink-0 group" data-cursor-hover>
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0">
            <div
              className="absolute inset-0 rounded-full opacity-70 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: "linear-gradient(135deg, #8b5cf6, #3b82f6, #06b6d4)",
              }}
            />
            <div className="absolute inset-[1.5px] rounded-full overflow-hidden flex items-center justify-center bg-black">
              <img src="/images/logo.jpg" alt="TSEC Cultural Committee Logo" className="w-full h-full object-cover" />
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
            className="block text-xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold tracking-wide sm:tracking-[0.06em] uppercase text-white leading-none"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Cultural <span className="gradient-text">Committee</span>
          </span>
        </Link>
      </div>
    </motion.nav>
  );
}
