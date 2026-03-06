/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        neonBlue: "#22d3ee",
        neonGreen: "#34d399",
        neonSky: "#38bdf8",
        darkUiLine: "#1e293b"
      },
      fontFamily: {
        sans: ["Space Grotesk", "Segoe UI", "sans-serif"]
      }
    }
  },
  plugins: []
};
