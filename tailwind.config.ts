import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F4F7FC",
        marian: {
          DEFAULT: "#1E3A8A",
          deep: "#0E1E5B",
          light: "#3B6BFF",
          glow: "#6FA0FF",
        },
        sky: {
          mist: "#DCE8FA",
          glass: "#A6C2F0",
        },
        gold: {
          DEFAULT: "#E5C07A",
          deep: "#C49B4A",
          light: "#F4DEAA",
        },
        warm: "#FFFFFF",
        charcoal: "#1A1F36",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Oswald", "Impact", "sans-serif"],
        sans: ["var(--font-inter)", "Poppins", "system-ui", "sans-serif"],
        display: ["var(--font-cormorant)", "Oswald", "Impact", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.02em",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(14, 30, 91, 0.12)",
        "glass-lg": "0 20px 60px -10px rgba(14, 30, 91, 0.25)",
        glow: "0 0 60px rgba(111, 160, 255, 0.35)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.6s ease-out forwards",
        shimmer: "shimmer 4s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
      backgroundImage: {
        "marian-gradient":
          "linear-gradient(135deg, #0E1E5B 0%, #1E3A8A 45%, #3B6BFF 100%)",
        "marian-radial":
          "radial-gradient(ellipse at top, rgba(111,160,255,0.35), transparent 60%), radial-gradient(ellipse at bottom right, rgba(228,192,122,0.18), transparent 50%), linear-gradient(180deg, #F4F7FC 0%, #DCE8FA 100%)",
        "sky-fade":
          "linear-gradient(180deg, #F4F7FC 0%, #DCE8FA 50%, #C9DCF6 100%)",
        "gold-shimmer":
          "linear-gradient(90deg, #E5C07A 0%, #F4DEAA 50%, #E5C07A 100%)",
        "glass-sheen":
          "linear-gradient(135deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.18) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
