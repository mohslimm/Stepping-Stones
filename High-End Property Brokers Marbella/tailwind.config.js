/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "warm-white": "#faf9f6",
        "warm-white-dark": "#f1efe9",
        terracotta: "#9c7818",
        "terracotta-dark": "#7d5f10",
        "sunlit-gold": "#d4af37",
        "sunlit-gold-dark": "#b59024",
        "dark-slate": "#0b2420",
        "dark-slate-light": "#173a34",
      },
      fontFamily: {
        header: ["Bodoni Moda", "Georgia", "serif"],
        body: ["Outfit", "sans-serif"],
      },
    },
  },
  plugins: [],
};
