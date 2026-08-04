"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function GradientOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Purple Orb - Top Left */}
      <motion.div
        className="orb orb-purple absolute w-[600px] h-[600px] -top-48 -left-48"
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Blue Orb - Top Right */}
      <motion.div
        className="orb orb-blue absolute w-[500px] h-[500px] -top-32 -right-32"
        animate={{
          x: [0, -25, 0],
          y: [0, 30, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      {/* Cyan Orb - Bottom Center */}
      <motion.div
        className="orb orb-cyan absolute w-[400px] h-[400px] bottom-0 left-1/2 -translate-x-1/2"
        animate={{
          x: [0, 20, 0],
          y: [0, -15, 0],
          scale: [1, 1.06, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />
    </div>
  );
}
