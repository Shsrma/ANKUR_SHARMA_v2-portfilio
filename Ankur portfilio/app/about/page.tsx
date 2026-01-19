"use client";

import { motion } from "framer-motion";
import OrbitalTechStack from "@/components/OrbitalTechStack";

export default function AboutPage() {
  return (
    <section className="min-h-screen px-6 md:px-20 pt-40 pb-24">
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-glow mb-16"
      >
        About Me
      </motion.h2>

      {/* Journey */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="glass p-8 mb-16 leading-relaxed"
      >
        <p>
          I am currently pursuing a Bachelor of Technology in
          Computer Science and Engineering at Vivekananda Global
          University, Jaipur (2022 – 2026).
        </p>

        <p className="mt-4">
          My academic journey has focused on building strong
          fundamentals in software engineering, data structures,
          operating systems, database management systems, and
          computer networks.
        </p>

        <p className="mt-4">
          Alongside academics, I actively build real-world
          projects involving full-stack development, cloud
          systems, blockchain concepts, and machine learning
          workflows.
        </p>
      </motion.div>

      {/* Education Timeline */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="space-y-8 mb-24"
      >
        <div className="glass p-6">
          <h3 className="text-xl font-semibold text-neon-cyan">
            Bachelor of Technology — Computer Science and
            Engineering
          </h3>
          <p className="mt-2">
            Vivekananda Global University, Jaipur
          </p>
          <p className="text-sm opacity-70">
            Aug 2022 – Jun 2026 | CGPA: 7.56 / 10
          </p>
        </div>

        <div className="glass p-6">
          <h3 className="text-xl font-semibold text-neon-violet">
            Senior Secondary (12th – Science)
          </h3>
          <p className="mt-2">
            RBSE — 2021 | Percentage: 85.5%
          </p>
        </div>

        <div className="glass p-6">
          <h3 className="text-xl font-semibold text-neon-cyan">
            Secondary (10th)
          </h3>
          <p className="mt-2">
            RBSE — 2019 | Percentage: 52.5%
          </p>
        </div>
      </motion.div>

      {/* Orbital Tech Stack */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <OrbitalTechStack />
      </motion.div>
    </section>
  );
}
