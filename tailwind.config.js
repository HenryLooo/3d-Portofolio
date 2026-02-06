/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#0a0a1a",
        secondary: "#c0bdd9",
        tertiary: "#12122a",
        "black-100": "#0d0d20",
        "black-200": "#07071a",
        "white-100": "#eef0f6",
        accent: "#00d4ff",
        "accent-magenta": "#ff3cac",
        "accent-blue": "#2b86c5",
        "glow": "#00d4ff",
      },
      boxShadow: {
        card: "0px 35px 120px -15px rgba(0, 212, 255, 0.15)",
        glow: "0 0 20px rgba(0, 212, 255, 0.3), 0 0 60px rgba(0, 212, 255, 0.1)",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern": "url('/src/assets/herobg.png')",
      },
    },
  },
  plugins: [],
};