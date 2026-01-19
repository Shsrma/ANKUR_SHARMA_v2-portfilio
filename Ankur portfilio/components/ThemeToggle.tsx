"use client";

import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const currentTheme =
    theme === "system" ? systemTheme : theme;

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={() =>
        setTheme(currentTheme === "dark" ? "light" : "dark")
      }
      className="
        relative w-12 h-12 rounded-full
        flex items-center justify-center
        glass overflow-hidden
      "
    >
      <motion.div
        key={currentTheme}
        initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
        transition={{ duration: 0.4 }}
        className="absolute"
      >
        {currentTheme === "dark" ? (
          <Moon className="text-neon-violet" />
        ) : (
          <Sun className="text-neon-cyan" />
        )}
      </motion.div>
    </motion.button>
  );
}
