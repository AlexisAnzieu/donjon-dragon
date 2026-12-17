import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        night: { DEFAULT: "#1b1320", deep: "#120c16", soft: "#261a2c" },
        wine: { DEFAULT: "#6a1b26", deep: "#4e121b" },
        ember: { DEFAULT: "#ff6b3d", soft: "#ff9a6e" },
        bone: { DEFAULT: "#f2e9dc", deep: "#e6d9c6" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
