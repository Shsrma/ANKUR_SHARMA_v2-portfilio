"use client";

import { motion, useAnimationFrame } from "framer-motion";
import { useRef } from "react";

const skills = [
  "Java",
  "Python",
  "C++",
  "HTML5",
  "CSS3",
  "JavaScript",
  "MySQL",
  "Git",
  "GitHub",
  "Linux",
  "Machine Learning",
  "Data Structures"
];

export default function OrbitalTechStack() {
  const orbitRef = useRef<HTMLDivElement>(null);

  useAnimationFrame((t) => {
    if (!orbitRef.current) return;
    orbitRef.current.style.transform = `rotate(${t / 60}deg)`;
  });

  const radius = 180;

  return (
    <div className="relative w-full flex justify-center py-24">
      {/* Core */}
      <div
        className="
          absolute w-28 h-28 rounded-full
          flex items-center justify-center
          bg-gradient-to-r from-neon-cyan to-neon-violet
          text-black font-semibold
          glow-cyan
        "
      >
        Tech Stack
      </div>

      {/* Orbit */}
      <div
        ref={orbitRef}
        className="relative w-[420px] h-[420px]"
      >
        {skills.map((skill, i) => {
          const angle =
            (i / skills.length) * Math.PI * 2;

          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          const depth =
            (Math.sin(angle) + 1) / 2;

          return (
            <motion.div
              key={skill}
              style={{
                transform: `translate(${x}px, ${y}px) scale(${
                  0.7 + depth * 0.6
                })`,
                zIndex: Math.floor(depth * 10)
              }}
              whileHover={{
                scale: 1.4,
                boxShadow:
                  "0 0 25px rgba(139,92,246,0.6)"
              }}
              className="
                absolute top-1/2 left-1/2
                -translate-x-1/2 -translate-y-1/2
                px-4 py-2 rounded-full
                glass text-sm cursor-pointer
                transition
              "
            >
              {skill}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
