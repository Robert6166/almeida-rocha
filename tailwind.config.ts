import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        grafite: "#0F1822",
        offwhite: "#F7F7F8",
        dourado: "#C9A86A",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      maxWidth: {
        content: "1280px",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.16, 1.08, 0.38, 0.98)",
        hover: "cubic-bezier(0.26, 1.04, 0.54, 1)",
        "out-sharp": "cubic-bezier(0.77, 0, 0.175, 1)",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201,168,106,0.45)" },
          "50%": { boxShadow: "0 0 0 14px rgba(201,168,106,0)" },
        },
        "pulse-glow-green": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(37,211,102,0.55)" },
          "50%": { boxShadow: "0 0 0 14px rgba(37,211,102,0)" },
        },
        seesaw: {
          "0%, 100%": { transform: "rotate(-4deg)" },
          "50%": { transform: "rotate(4deg)" },
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 2.4s cubic-bezier(0.4,0,0.6,1) infinite",
        "pulse-glow-green": "pulse-glow-green 2.4s cubic-bezier(0.4,0,0.6,1) infinite",
        seesaw: "seesaw 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
