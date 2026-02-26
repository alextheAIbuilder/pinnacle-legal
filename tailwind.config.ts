import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: { 50: "#f0f3f9", 100: "#d9e0f0", 500: "#1e3a5f", 600: "#162d4a", 700: "#0f2035", 800: "#0a1628", 900: "#050b14" },
        gold: { 50: "#fdf9ef", 100: "#f9f0d3", 400: "#d4a843", 500: "#c4952a", 600: "#a67c22" },
      },
    },
  },
  plugins: [],
};

export default config;
