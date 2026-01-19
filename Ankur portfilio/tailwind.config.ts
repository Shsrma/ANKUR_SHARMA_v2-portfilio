import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: {
          dark: "#020617",
          light: "#0f172a"
        },
        neon: {
          cyan: "#22d3ee",
          violet: "#8b5cf6",
          blue: "#3b82f6",
          purple: "#a855f7"
        },
        glass: {
          dark: "rgba(15, 23, 42, 0.6)",
          light: "rgba(241, 245, 249, 0.6)"
        }
      },
      backdropBlur: {
        xs: "2px",
        sm: "6px",
        md: "12px",
        lg: "20px",
        xl: "32px"
      },
      boxShadow: {
        neonCyan:
          "0 0 20px rgba(34,211,238,0.35), 0 0 60px rgba(34,211,238,0.15)",
        neonViolet:
          "0 0 20px rgba(139,92,246,0.35), 0 0 60px rgba(139,92,246,0.15)",
        cinematic:
          "0 40px 120px rgba(0,0,0,0.45)"
      },
      backgroundImage: {
        "neon-gradient":
          "linear-gradient(135deg, #22d3ee 0%, #8b5cf6 100%)",
        "radial-glow":
          "radial-gradient(circle at center, rgba(139,92,246,0.25), transparent 70%)"
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseSlow: "pulse 4s ease-in-out infinite",
        spinSlow: "spin 20s linear infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
