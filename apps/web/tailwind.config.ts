import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#4a2436",
        paper: "#fff8f6",
        sand: "#f8dde6",
        clay: "#c65d80",
        gold: "#d1a06a",
        line: "#f3d7e0",
        deep: "#5c2740",
        "deep-2": "#7a3350",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
