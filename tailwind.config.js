/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./context/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        espresso: {
          950: "#170E08",
          900: "#241509",
          800: "#33200F",
          700: "#432C18",
          600: "#5B3E22",
        },
        gold: {
          300: "#E6CC8E",
          400: "#D6B468",
          500: "#C19A49",
          600: "#A87C2E",
          700: "#8A6325",
        },
        ivory: {
          50: "#FDFBF6",
          100: "#F8F2E7",
          200: "#EFE4CE",
        },
        clay: {
          400: "#BC6F45",
          500: "#A5552E",
          600: "#8C4226",
        },
        charcoal: {
          900: "#1D1712",
          700: "#3A3128",
          500: "#675B4D",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.22em",
      },
      backgroundImage: {
        "thread-line": "linear-gradient(90deg, transparent, currentColor, transparent)",
      },
      maxWidth: {
        content: "1280px",
      },
    },
  },
  plugins: [],
};
