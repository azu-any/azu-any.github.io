import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        surface: "var(--surface)",
        ink: "var(--ink)",
        "ink-soft": "var(--ink-soft)",
        "ink-muted": "var(--ink-muted)",
        teal: "var(--teal)",
        "teal-ink": "var(--teal-ink)",
        seafoam: "var(--seafoam)",
        lilac: "var(--lilac)",
        "lilac-field": "var(--lilac-field)",
        "lilac-mid": "var(--lilac-mid)",
        line: "var(--line)",
      },
      fontFamily: {
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        stage: "77.5rem",
        measure: "68ch",
      },
    },
  },
  plugins: [],
};

export default config;
