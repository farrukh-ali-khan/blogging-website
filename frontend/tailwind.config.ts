import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Source Serif Pro"', "serif"],
        heading: ['"Libre Baskerville"', "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        newspaper: "#0f172a",
        accent: "#dc2626",
      },
    },
  },
  plugins: [],
};

export default config;
