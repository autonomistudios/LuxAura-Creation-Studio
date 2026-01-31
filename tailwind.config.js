/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#f2b90d",
        "primary-hover": "#d9a50b",
        "background-light": "#f8f8f5",
        "background-dark": "#0a0a0a",
        "background-deep": "#050505",
        "surface-dark": "#121212",
        "surface-light": "#ffffff",
        "surface-highlight": "#1E1E1E",
        "border-gold": "#685a31",
        "gold-dim": "#8a7538",
        "text-secondary": "#cbbc90",
        "text-gold": "#cbbc90",
        "input-bg": "#342d18",
        "input-border": "#685a31",
        "studio-panel": "rgba(10, 10, 10, 0.8)",
      },
      fontFamily: {
        "display": ["Spline Sans", "sans-serif"],
        "body": ["Manrope", "sans-serif"],
        "serif": ["Noto Serif", "serif"],
        "mono": ["Space Grotesk", "monospace"],
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(242, 185, 13, 0.15)',
        'gold': '0 4px 20px -2px rgba(242, 185, 13, 0.3)',
      }
    },
  },
  plugins: [
    require('@tailwindcss/container-queries'),
  ],
}
