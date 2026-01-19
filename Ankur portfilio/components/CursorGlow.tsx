"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    const speed = 0.12;

    const move = () => {
      currentX += (mouseX - currentX) * speed;
      currentY += (mouseY - currentY) * speed;

      glow.style.transform = `translate3d(${currentX - 150}px, ${
        currentY - 150
      }px, 0)`;

      requestAnimationFrame(move);
    };

    move();

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", onMouseMove);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      className={`
        pointer-events-none fixed top-0 left-0 w-[300px] h-[300px]
        rounded-full blur-3xl opacity-60 transition-colors duration-500
        ${
          theme === "dark"
            ? "bg-[rgba(139,92,246,0.35)]"
            : "bg-[rgba(34,211,238,0.35)]"
        }
      `}
    />
  );
}
