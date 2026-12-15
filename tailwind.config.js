/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--c-paper) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        edge: "rgb(var(--c-edge) / <alpha-value>)",
        warm: "rgb(var(--c-warm) / <alpha-value>)",
        onaccent: "rgb(var(--c-onaccent) / <alpha-value>)",
        accent: { DEFAULT: "rgb(var(--c-accent) / <alpha-value>)", soft: "rgb(var(--c-soft) / <alpha-value>)" },
        danger: { DEFAULT: "rgb(var(--c-danger) / <alpha-value>)", soft: "rgb(var(--c-danger-soft) / <alpha-value>)" },
      },
      fontFamily: {
        display: ['"Lato"', '"Helvetica Neue"', "Arial", "sans-serif"],
        sans: ['"Lato"', '"Helvetica Neue"', "Arial", "sans-serif"],
        heading: ['"Lato"', '"Helvetica Neue"', "Arial", "sans-serif"],
      },
      // Köşeler her yerde az yuvarlak: daha sade ve düzgün görünüm.
      borderRadius: {
        sm: "2px",
        DEFAULT: "3px",
        md: "3px",
        lg: "3px",
        xl: "4px",
        "2xl": "4px",
        "3xl": "4px",
      },
      boxShadow: {
        soft: "none",
        card: "none",
        gold: "none",
      },
    },
  },
  plugins: [],
};
