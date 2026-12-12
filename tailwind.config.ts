import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--c-bg) / <alpha-value>)",
        panel: "rgb(var(--c-panel) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        sub: "rgb(var(--c-sub) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        "line-strong": "rgb(var(--c-line) / <alpha-value>)",
        accent: "#3da06a",
        "accent-soft": "#e7f4ec",
        "accent-ink": "#2c7a4c",
      },
      borderRadius: {
        panel: "24px",
        card: "18px",
        chip: "12px",
      },
      fontFamily: {
        sans: ['var(--font-manrope)', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(22,22,22,.04), 0 8px 24px -12px rgba(22,22,22,.06)",
      },
      maxWidth: {
        shell: "1180px",
      },
      keyframes: {
        "pulse-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
      },
      animation: {
        "pulse-dot": "pulse-dot 2.4s cubic-bezier(.16,1,.3,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;