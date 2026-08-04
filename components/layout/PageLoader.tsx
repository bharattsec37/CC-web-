"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function PageLoader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 300);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="page-loader"
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Logo Mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-6"
          >
            {/* Animated Logo */}
            <div className="relative w-16 h-16">
              <motion.div
                className="absolute inset-0 rounded-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, #8b5cf6, #3b82f6, #06b6d4)",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              <div
                className="absolute inset-[2px] rounded-[14px] flex items-center justify-center"
                style={{ background: "#050505" }}
              >
                <span
                  className="font-grotesk font-bold text-xl gradient-text"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  TC
                </span>
              </div>
            </div>

            <div className="text-center">
              <h2
                className="font-grotesk text-lg font-semibold text-white"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                TSEC Cultural
              </h2>
              <p className="text-text-secondary text-sm mt-1">Loading experience...</p>
            </div>

            {/* Progress Bar */}
            <div className="w-48 h-[2px] bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, #8b5cf6, #3b82f6, #06b6d4)",
                  width: `${Math.min(progress, 100)}%`,
                }}
                transition={{ duration: 0.2 }}
              />
            </div>

            <p className="text-text-muted text-xs font-mono">
              {Math.round(Math.min(progress, 100))}%
            </p>
          </motion.div>

          {/* Floating dots */}
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{
                background: ["#8b5cf6", "#3b82f6", "#06b6d4"][i],
                left: `${20 + i * 30}%`,
                top: `${20 + i * 20}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 2 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
