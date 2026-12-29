import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        cream: "#FFFBF7",
        ink: "#1C1917",
        matcha: {
          50: "#F6FAEC",
          100: "#E8F3D1",
          200: "#D2E8A8",
          300: "#B3D775",
          400: "#93C448",
          500: "#72A828",
          600: "#58871B",
          700: "#446817",
          800: "#385418",
          900: "#2F4617",
        },
        blush: {
          50: "#FFF1F5",
          100: "#FFE4EC",
          200: "#FECDD9",
          300: "#FDA4BA",
          400: "#FB7196",
          500: "#F24877",
          600: "#DB2763",
          700: "#B81B51",
          800: "#991947",
          900: "#821940",
        },
      },
    },
  },
  plugins: [],
};

export default config;
