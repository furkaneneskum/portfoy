/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAF8F3",
        ink: "#1F1B16",
        muted: "#5F574E",
        line: "#DDD5C8",
        accent: { DEFAULT: "#2F4A3B", soft: "#E8EEE9" },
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
