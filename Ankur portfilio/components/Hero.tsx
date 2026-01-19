"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";

const titles = [
  "Software Engineer",
  "Web Developer",
  "ML Enthusiast"
];

export default function Hero() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (
      index === titles.length &&
      subIndex === 0
    ) {
      setIndex(0);
    }

    if (
      subIndex === titles[index]?.length + 1 &&
      !deleting
    ) {
      setTimeout(() => setDeleting(true), 1000);
      return;
    }

    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % titles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) =>
        prev + (deleting ? -1 : 1)
      );
    }, deleting ? 50 : 120);

    setText(
      titles[index]?.substring(0, subIndex)
    );

    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting]);

  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center relative">
      {/* Profile Image */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="
          relative w-48 h-48 mb-10
          rounded-full overflow-hidden
          glow-violet
        "
      >
        <Image
          src="/A3p.jpeg"
          alt="Ankur Sharma"
          fill
          priority
          className="object-cover"
        />
      </motion.div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-4xl md:text-6xl font-bold text-glow"
      >
        Hello, I&apos;m Ankur Sharma
      </motion.h1>

      {/* Typing subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 text-xl text-neon-cyan h-8"
      >
        {text}
        <span className="animate-pulse">|</span>
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="mt-12 flex gap-6"
      >
        <a
          href="/Ankur_Sharma_v2_Resume.pdf"
          download
          className="
            px-8 py-4 rounded-full
            bg-gradient-to-r from-neon-cyan to-neon-violet
            text-black font-semibold
            glow-cyan hover:scale-105 transition
          "
        >
          Download Resume
        </a>

        <Link
          href="/contact"
          className="
            px-8 py-4 rounded-full
            glass hover:glow-violet
            transition
          "
        >
          Contact Me
        </Link>
      </motion.div>
    </section>
  );
}
