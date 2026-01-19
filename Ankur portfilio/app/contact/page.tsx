"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch(
        "http://localhost:5000/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(form)
        }
      );

      if (!res.ok) throw new Error();

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="min-h-screen px-6 md:px-20 pt-40 pb-24">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold text-glow mb-16"
      >
        Contact Me
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <p>
            Primary Email:{" "}
            <a
              href="mailto:ankur.sharma2003920@outlook.com"
              className="text-neon-cyan"
            >
              ankur.sharma2003920@outlook.com
            </a>
          </p>

          <p>
            Alternate Email:{" "}
            <a
              href="mailto:ankur.sharma2003920@gmail.com"
              className="text-neon-cyan"
            >
              ankur.sharma2003920@gmail.com
            </a>
          </p>

          <p>WhatsApp: +91 9414407192</p>

          <p>
            LinkedIn:{" "}
            <a
              href="https://www.linkedin.com/in/ankur-s-52686427b"
              target="_blank"
              className="text-neon-violet"
            >
              linkedin.com/in/ankur-s-52686427b
            </a>
          </p>

          <p>
            GitHub:{" "}
            <a
              href="https://github.com/Shsrma"
              target="_blank"
              className="text-neon-violet"
            >
              github.com/Shsrma
            </a>
          </p>

          <p>Kaggle: https://www.kaggle.com/ankur20sharma</p>
          <p>Discord: ankursharma_04180</p>
          <p>
            Instagram:{" "}
            <a
              href="https://www.instagram.com/ankur__sharmaaa/?__pwa=1"
              target="_blank"
              className="text-neon-violet"
            >
              @ankur__sharmaaa
            </a>
          </p>

          <p>Snapchat: asharma231231</p>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass p-8 space-y-6"
        >
          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-transparent border border-white/10"
          />

          <input
            name="email"
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-transparent border border-white/10"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            required
            className="w-full p-3 rounded-lg bg-transparent border border-white/10"
          />

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full py-3 rounded-full bg-gradient-to-r from-neon-cyan to-neon-violet text-black font-semibold glow-cyan"
          >
            {status === "loading"
              ? "Sending..."
              : "Send Message"}
          </button>

          {status === "success" && (
            <p className="text-green-400">
              Message sent successfully.
            </p>
          )}

          {status === "error" && (
            <p className="text-red-400">
              Something went wrong. Please try again.
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
