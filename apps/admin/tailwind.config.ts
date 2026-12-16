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
        line: "#f3d7e0",
        deep: "#5c2740",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
