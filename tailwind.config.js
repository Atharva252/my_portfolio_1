/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx,ts,tsx}",
    "./src/components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0f172a",
        surface: "#0f172a",
        card: "#111827",
        pane: "#1e293b",
        accent: "#38bdf8",
        softText: "#cbd5e1"
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(ellipse at 10% 10%, rgba(56,189,248,0.08), transparent 20%), radial-gradient(ellipse at 90% 90%, rgba(139,92,246,0.06), transparent 20%)'
      }
    }
  },
  plugins: []
};
