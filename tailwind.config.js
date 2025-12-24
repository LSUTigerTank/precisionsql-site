/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#1A1F27",
        surface: "#232832",
        precisionBlue: "#0F6CBD",
        steelGray: "#636E75",
        accentOrange: "#F28C28"
      },
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"]
      },
      boxShadow: {
        soft: "0 18px 40px rgba(0,0,0,0.35)"
      }
    }
  },
  plugins: []
};
