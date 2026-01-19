"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Certifications", path: "/certifications" },
  { name: "Contact", path: "/contact" }
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="
        fixed top-6 left-1/2 -translate-x-1/2 z-50
        glass px-10 py-4 flex items-center gap-8
        shadow-cinematic
      "
    >
      {navItems.map((item) => {
        const active = pathname === item.path;

        return (
          <Link key={item.path} href={item.path}>
            <motion.span
              whileHover={{ scale: 1.15 }}
              className={`
                relative cursor-pointer font-medium tracking-wide
                ${
                  active
                    ? "text-neon-cyan text-glow"
                    : "text-slate-300 hover:text-neon-violet"
                }
              `}
            >
              {item.name}

              {active && (
                <motion.span
                  layoutId="nav-underline"
                  className="
                    absolute -bottom-2 left-0 w-full h-[2px]
                    bg-gradient-to-r from-neon-cyan to-neon-violet
                  "
                />
              )}
            </motion.span>
          </Link>
        );
      })}

      <ThemeToggle />
    </motion.nav>
  );
}
