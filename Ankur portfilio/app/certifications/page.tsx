"use client";

import { motion } from "framer-motion";

const certifications = [
  "Excel Basics for Data Analysis — Coursera",
  "Data Visualization and Dashboards with Excel and Cognos — Coursera",
  "Introduction to Data Analytics — Coursera",
  "Data Visualization — Coursera",
  "Data Science Math Skills — Coursera",
  "Business Fundamentals for Entrepreneurs (Part 2: External Operations) — NPTEL",
  "Management Information System — NPTEL"
];

const achievements = [
  "Participated in Hackathon 2.0 (2022).",
  "Participated in Hackathon 3.0 (2023).",
  "Actively built and maintained real-world projects on GitHub."
];

export default function CertificationsPage() {
  return (
    <section className="min-h-screen px-6 md:px-20 pt-40 pb-24">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold text-glow mb-16"
      >
        Certifications & Achievements
      </motion.h2>

      {/* Certifications */}
      <div className="grid md:grid-cols-2 gap-8 mb-20">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass p-6 hover:glow-cyan transition"
          >
            {cert}
          </motion.div>
        ))}
      </div>

      {/* Achievements */}
      <motion.h3
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-2xl font-semibold text-neon-violet mb-6"
      >
        Achievements
      </motion.h3>

      <motion.ul
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-4 list-disc list-inside"
      >
        {achievements.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </motion.ul>
    </section>
  );
}

