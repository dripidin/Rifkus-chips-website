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
        brand: {
          yellow: "#FDCB02",
          blue: "#0056A4",
          orange: "#E35205",
          neutral: "#FDF8EE",
          dark: "#1A1A2E",
        },
        surface: {
          base: "var(--color-surface)",
          alt: "var(--color-surface-alt)",
        },
        text: {
          primary: "var(--color-text)",
          muted: "var(--color-text-muted)",
        },
        border: "var(--color-border)",
        shadow: "var(--color-shadow)",
      },
      fontFamily: {
        display: ["var(--font-brushed)", "Impact", "sans-serif"],
        heading: ["var(--font-gobold)", "Impact", "sans-serif"],
        accent: ["var(--font-walk)", "cursive"],
        body: ["var(--font-boricua)", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
        34: "8.5rem",
        38: "9.5rem",
        42: "10.5rem",
        50: "12.5rem",
        66: "16.5rem",
        78: "19.5rem",
        90: "22.5rem",
        100: "25rem",
      },
      animation: {
        "marquee": "marquee 30s linear infinite",
        "marquee-reverse": "marquee-reverse 30s linear infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(253, 203, 2, 0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(253, 203, 2, 0.8)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
