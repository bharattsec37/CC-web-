"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/committee", label: "Committee" },
  { href: "/certificates", label: "Certificates" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/contact", label: "Contact" },
  { href: "/admin", label: "Admin" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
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

        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between relative z-10">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group" data-cursor-hover>
            <div className="relative w-10 h-10 flex-shrink-0">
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
            <div className="hidden sm:block">
              <span
                className="text-white font-semibold text-sm leading-none"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                TSEC Cultural
              </span>
              <p className="text-text-muted text-[10px] leading-none mt-0.5">
                Committee
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                  pathname === link.href ? "active text-white" : ""
                }`}
                data-cursor-hover
              >
                {link.label}
              </Link>
            ))}
          </div>



          {/* Mobile Hamburger */}
          <motion.button
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl glass-light"
            onClick={() => setMobileOpen(!mobileOpen)}
            whileTap={{ scale: 0.95 }}
            data-cursor-hover
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={18} className="text-white" />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={18} className="text-white" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{ background: "rgba(5,5,5,0.98)" }}
          >
            {/* Gradient orbs inside mobile menu */}
            <div className="absolute top-0 right-0 w-64 h-64 orb orb-purple opacity-30" />
            <div className="absolute bottom-0 left-0 w-48 h-48 orb orb-blue opacity-20" />

            <div className="relative h-full flex flex-col items-center justify-center gap-2 px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    className={`block text-3xl font-semibold py-3 transition-colors duration-200 ${
                      pathname === link.href
                        ? "gradient-text"
                        : "text-text-secondary hover:text-white"
                    }`}
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}



              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-8 text-text-muted text-sm"
              >
                Where Creativity Meets Campus.
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
