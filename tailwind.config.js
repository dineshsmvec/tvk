/** @type {import("tailwindcss").Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neonBlue: "#0bf",
        neonGreen: "#0f0",
        neonPurple: "#f0f",
        darkUiLine: "#334155"
      },
      fontFamily: {
        sans: ["Inter", "Roboto", "sans-serif"],
      }
    },
  },
  plugins: [],
}
