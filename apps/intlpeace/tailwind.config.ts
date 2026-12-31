import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: "#091C15",
          900: "#0F2D22",
          800: "#164031",
          700: "#1F5743",
          600: "#2C7359",
        },
        gold: {
          100: "#FDF8EC",
          200: "#F5E5BD",
          300: "#E6C87E",
          400: "#D4AA52",
          500: "#C29138",
          600: "#9E7224",
        },
        ivory: {
          50: "#FCFBF8",
          100: "#F5F3EC",
          200: "#EAE5D8",
          300: "#DCD5C4",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
