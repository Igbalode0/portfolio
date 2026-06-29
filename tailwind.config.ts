import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Semantic tokens — driven by CSS variables (see globals.css)
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        faint: "rgb(var(--faint) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        accent: {
          DEFAULT: "#C6A87D",
          soft: "#D8C2A1",
          deep: "#A98959",
        },
      },
      fontFamily: {
        display: ["var(--font-clash)", "Space Grotesk", "Satoshi", "ui-sans-serif", "system-ui"],
        sans: ["Inter", "var(--font-satoshi)", "ui-sans-serif", "system-ui"],
        satoshi: ["Satoshi", "Space Grotesk", "Inter", "ui-sans-serif", "system-ui"],
      },
      fontSize: {
        // Fluid editorial scale
        "display-xl": ["clamp(3.5rem, 14vw, 13rem)", { lineHeight: "0.92", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.75rem, 8vw, 6rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        "display-md": ["clamp(2rem, 5vw, 3.75rem)", { lineHeight: "1.02", letterSpacing: "-0.015em" }],
      },
      letterSpacing: {
        ultra: "0.32em",
      },
      maxWidth: {
        container: "1320px",
      },
      spacing: {
        section: "clamp(6rem, 14vw, 11rem)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(10,10,10,0.04), 0 12px 40px -12px rgba(10,10,10,0.12)",
        lift: "0 1px 2px rgba(10,10,10,0.05), 0 30px 60px -20px rgba(10,10,10,0.22)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
