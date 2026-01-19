"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Hybrid Blockchain Cloud Storage System",
    period: "Jul 2025 – Nov 2025",
    description: [
      "Designed a hybrid cloud storage architecture combining blockchain immutability with traditional cloud systems.",
      "Implemented cryptographic hashing (SHA-256) to ensure data integrity.",
      "Built secure backend workflows for file upload, verification, and retrieval."
    ],
    tech: "Python, Blockchain, Cloud Storage, Cryptography",
    github: "https://github.com/Shsrma/ASproject_hybrid"
  },
  {
    title: "Credit Card Fraud Detection System",
    period: "Jul 2025 – Nov 2025",
    description: [
      "Developed a transaction monitoring system to detect fraudulent credit card transactions.",
      "Performed data preprocessing and feature engineering.",
      "Designed modular backend architecture for ML integration."
    ],
    tech: "Python, Machine Learning, MySQL",
    github: "https://github.com/Shsrma/CCRD"
  },
  {
    title: "Disease Prediction System",
    period: "2024",
    description: [
      "Built a machine learning model to predict diseases using symptom-based datasets.",
      "Achieved approximately 85% prediction accuracy through model tuning."
    ],
    tech: "Python, Machine Learning"
  }
];

export default function ProjectsPage() {
  return (
    <section className="min-h-screen px-6 md:px-20 pt-40 pb-24">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold text-glow mb-16"
      >
        Featured Projects
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ scale: 1.03 }}
            className="glass p-8 hover:glow-violet transition"
          >
            <h3 className="text-2xl font-semibold text-neon-cyan">
              {project.title}
            </h3>

            <p className="text-sm opacity-70 mt-1">
              {project.period}
            </p>

            <ul className="mt-4 space-y-2 list-disc list-inside">
              {project.description.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <p className="mt-4 text-sm text-neon-violet">
              {project.tech}
            </p>

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                className="inline-block mt-6 text-neon-cyan hover:underline"
              >
                View on GitHub →
              </a>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
