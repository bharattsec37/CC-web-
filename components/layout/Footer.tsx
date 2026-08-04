"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Phone,
  Heart,
  ExternalLink,
  Globe,
  MessageCircle,
  Share2,
  Code,
} from "lucide-react";

const QUICK_LINKS = [
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/committee", label: "Committee" },
  { href: "/certificates", label: "Certificates" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/register", label: "Register" },
];

const SOCIAL_LINKS = [
  { icon: MessageCircle, href: "https://instagram.com/tsec_cultural", label: "Instagram", color: "#e1306c" },
  { icon: Share2, href: "https://twitter.com/tsec_cultural", label: "Twitter", color: "#1da1f2" },
  { icon: Code, href: "https://github.com/tsec-cultural", label: "GitHub", color: "#ffffff" },
  { icon: Globe, href: "https://linkedin.com/company/tsec-cultural", label: "LinkedIn", color: "#0a66c2" },
  { icon: Mail, href: "mailto:culturalcommittee@tsec.edu.in", label: "Email", color: "#8b5cf6" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 orb orb-purple opacity-10 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                <div
                  className="absolute inset-0 rounded-xl"
                  style={{
                    background: "linear-gradient(135deg, #8b5cf6, #3b82f6, #06b6d4)",
                  }}
                />
                <div
                  className="absolute inset-[1.5px] rounded-[10px] flex items-center justify-center"
                  style={{ background: "#050505" }}
                >
                  <span
                    className="text-xs font-bold gradient-text"
                    style={{ fontFamily: "Space Grotesk, sans-serif" }}
                  >
                    TC
                  </span>
                </div>
              </div>
              <div>
                <p
                  className="text-white font-semibold"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  TSEC Cultural Committee
                </p>
                <p className="text-text-muted text-xs">Thakur Shyamnarayan Engineering College (TSEC)</p>
              </div>
            </div>
            <p className="text-text-secondary text-sm max-w-sm mb-6 leading-relaxed">
              Fostering creativity, culture, and community on campus
              through art, music, dance, drama, and more.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 glass-light rounded-xl flex items-center justify-center text-text-secondary hover:text-white transition-colors duration-200"
                  title={social.label}
                  data-cursor-hover
                >
                  <social.icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-white font-semibold text-sm mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary text-sm hover:text-white transition-colors duration-200 flex items-center gap-1.5 group"
                    data-cursor-hover
                  >
                    <span className="w-1 h-1 rounded-full bg-accent-purple opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-white font-semibold text-sm mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-text-secondary text-sm">
                <MapPin size={14} className="text-accent-purple flex-shrink-0 mt-0.5" />
                <span>
                  S.V. Road, Bandra (W),<br />Mumbai — 400050
                </span>
              </li>
              <li className="flex items-center gap-2.5 text-text-secondary text-sm">
                <Mail size={14} className="text-accent-purple flex-shrink-0" />
                <a
                  href="mailto:culturalcommittee@tsec.edu.in"
                  className="hover:text-white transition-colors"
                >
                  culturalcommittee@tsec.edu.in
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-text-secondary text-sm">
                <Phone size={14} className="text-accent-purple flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs">
            © 2025 TSEC Cultural Committee. All rights reserved.
          </p>
          <p className="text-text-muted text-xs flex items-center gap-1.5">
            Designed & Developed with{" "}
            <Heart size={11} className="text-accent-purple fill-accent-purple" />{" "}
            by{" "}
            <a
              href="https://github.com/bharatpatel"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-white transition-colors inline-flex items-center gap-1"
              data-cursor-hover
            >
              Bharat Patel
              <ExternalLink size={10} />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
