"use client";

import { motion } from "framer-motion";

export default function AnimatedDiamonds({ isHovered = false }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {/* Outer Diamond */}
      <motion.div
        animate={{
          rotate: [0, 360],
          scale: isHovered ? 1.06 : 1,
        }}
        transition={{
          rotate: { duration: 45, repeat: Infinity, ease: "linear" },
          scale: { duration: 0.4, ease: "easeOut" },
        }}
        className="absolute w-67.5 h-67.5 md:w-96 md:h-96 border border-dotted border-gray-200"
        style={{ color: "transparent" }}
      />

      {/* Middle Diamond (Counter-rotating) */}
      <motion.div
        animate={{
          rotate: [30, -330],
          scale: isHovered ? 1.03 : 1,
        }}
        transition={{
          rotate: { duration: 65, repeat: Infinity, ease: "linear" },
          scale: { duration: 0.4, ease: "easeOut" },
        }}
        className="absolute w-57.5 h-57.5 md:w-88 md:h-88 border border-dotted border-gray-300"
      />

      {/* Inner Diamond */}
      <motion.div
        animate={{
          rotate: [60, 420],
          scale: isHovered ? 1.08 : 1,
        }}
        transition={{
          rotate: { duration: 85, repeat: Infinity, ease: "linear" },
          scale: { duration: 0.4, ease: "easeOut" },
        }}
        className="absolute w-47.5 h-47.5 md:w-80 md:h-80 border border-dotted border-gray-400"
      />
    </div>
  );
}
