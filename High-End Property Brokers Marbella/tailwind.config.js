/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "warm-white": "#faf5ee",
        "warm-white-dark": "#efe7db",
        terracotta: "#9a4829",
        "terracotta-dark": "#7d381e",
        "sunlit-gold": "#d49b57",
        "sunlit-gold-dark": "#b57e3c",
        "dark-slate": "#2f3e2e",
        "dark-slate-light": "#4a5b48",
      },
      fontFamily: {
        header: ["Fraunces", "Georgia", "serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
