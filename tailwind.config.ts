import type { Config } from "tailwindcss";

function rgbVar(name: string) {
  return `rgb(var(${name}) / <alpha-value>)`;
}

const config: Config = {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: rgbVar("--c-base"),
          panel: rgbVar("--c-panel"),
          raised: rgbVar("--c-raised"),
          border: rgbVar("--c-border"),
        },
        ink: {
          DEFAULT: rgbVar("--c-ink"),
          muted: rgbVar("--c-ink-muted"),
          faint: rgbVar("--c-ink-faint"),
        },
        amber: {
          DEFAULT: rgbVar("--c-amber"),
          soft: rgbVar("--c-amber-soft"),
        },
        teal: {
          DEFAULT: rgbVar("--c-teal"),
          deep: rgbVar("--c-teal-deep"),
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        grid: "linear-gradient(to right, #ffffff08 1px, transparent 1px), linear-gradient(to bottom, #ffffff08 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        blink: "blink 1s step-start infinite",
        fadeUp: "fadeUp 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;
