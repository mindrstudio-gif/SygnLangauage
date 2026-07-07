import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#04060D", // page background
          900: "#080B16", // section alt background
          800: "#0C1120", // card background
          700: "#131A2E", // raised surface
          600: "#1C2540", // borders / dividers
        },
        volt: {
          DEFAULT: "#3D7BFF", // electric blue — primary action
          soft: "#6E9BFF",
          glow: "rgba(61, 123, 255, 0.35)",
        },
        pulse: {
          DEFAULT: "#8B5CF6", // purple — zodiac / accent
          soft: "#A88BFA",
          glow: "rgba(139, 92, 246, 0.30)",
        },
        ember: {
          DEFAULT: "#F04E5E", // subtle red — bold / high risk
          glow: "rgba(240, 78, 94, 0.25)",
        },
        mist: {
          100: "#EDF1FA", // primary text
          300: "#B8C2DA", // secondary text
          500: "#7C88A6", // muted text
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "glow-volt": "0 0 28px rgba(61, 123, 255, 0.35)",
        "glow-volt-sm": "0 0 14px rgba(61, 123, 255, 0.30)",
        "glow-pulse": "0 0 28px rgba(139, 92, 246, 0.28)",
        "glow-ember": "0 0 22px rgba(240, 78, 94, 0.25)",
        card: "0 12px 40px rgba(0, 0, 0, 0.45)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
        typing: {
          "0%, 60%, 100%": { transform: "translateY(0)", opacity: "0.4" },
          "30%": { transform: "translateY(-4px)", opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        "pulse-soft": "pulse-soft 2.2s ease-in-out infinite",
        typing: "typing 1.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
