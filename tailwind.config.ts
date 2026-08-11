import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#071317",
        canvas: "#0d1d20",
        panel: "#13272b",
        line: "#274349",
        fog: "#91a8a5",
        cloud: "#e6f1ea",
        mint: "#a9e5b5",
        ember: "#ff9d73",
        sky: "#9bd3ff",
        lavender: "#c9baff",
      },
      fontFamily: {
        sans: ["var(--font-fira-sans)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-fira-code)", "ui-monospace", "SFMono-Regular"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(169, 229, 181, 0.18), 0 20px 70px rgba(0, 0, 0, 0.3)",
        soft: "0 14px 40px rgba(0, 0, 0, 0.18)",
      },
      borderRadius: {
        xl: "1.15rem",
        "2xl": "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
