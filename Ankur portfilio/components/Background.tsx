"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Background() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const glowColor =
    theme === "dark"
      ? "rgba(139,92,246,0.25)"
      : "rgba(34,211,238,0.25)";

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Radial glow */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: `radial-gradient(circle at center, ${glowColor}, transparent 70%)`
        }}
        transition={{ duration: 6, repeat: Infinity, repeatType: "mirror" }}
      />

      {/* Floating particles */}
      {[...Array(40)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-white/10 dark:bg-white/5"
          style={{
            width: Math.random() * 3 + 2,
            height: Math.random() * 3 + 2,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.2, 0.8, 0.2]
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 5
          }}
        />
      ))}

      {/* Grid depth layer */}
      <div className="absolute inset-0 bg-grid opacity-20 dark:opacity-30" />
    </div>
  );
}
