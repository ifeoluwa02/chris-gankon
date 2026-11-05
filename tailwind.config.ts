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
        navy: {
          950: "#050E17",
          900: "#081726",
          850: "#0B1E32",
          800: "#0E263F",
          700: "#143557",
          600: "#1D4773",
        },
        gold: {
          100: "#FDF8ED",
          200: "#F6E7C4",
          300: "#ECCE8E",
          400: "#E2B86E",
          500: "#D39F49",
          600: "#B88432",
          700: "#916422",
        },
        cream: {
          50: "#FDFCF9",
          100: "#F8F5EE",
          200: "#F0ECE1",
          300: "#E3DDD0",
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

