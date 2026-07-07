/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      colors: {
        navy: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#3b82f6",
          500: "#1c03fc",
          600: "#1d4ed8",
          700: "#1e40af",
          800: "#1e3a8a",
          900: "#172554",
        },
        gold: {
          50: "#fdf7ec",
          100: "#faecce",
          200: "#f3d69c",
          300: "#ecc06b",
          400: "#e0a458",
          500: "#c9863a",
          600: "#a4692c",
          700: "#7d4f22",
        },
        kanga: {
          teal: "#1c6e6e",
          rust: "#b3502b",
        },
      },
      boxShadow: {
        card: "0 1px 2px rgba(12,23,40,0.06), 0 4px 16px rgba(12,23,40,0.05)",
      },
    },
  },
  plugins: [],
};
