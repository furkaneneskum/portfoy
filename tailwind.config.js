/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F7F7F4",
        ink: "#15171C",
        muted: "#5B616E",
        line: "#E5E3DD",
        accent: { DEFAULT: "#2F5BD8", soft: "#E8EEFC" },
        luxury: {
          gold: "#C9A227",
          "gold-light": "#E8D48B",
          navy: "#0B1220",
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        heading: ['"Manrope"', '"Inter"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        gold: "0 0 40px rgba(201, 162, 39, 0.15)",
        soft: "0 8px 20px -8px rgba(21, 23, 28, 0.35)",
        card: "0 24px 48px -24px rgba(21, 23, 28, 0.25)",
      },
    },
  },
  plugins: [],
};
