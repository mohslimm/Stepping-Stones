/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        linen: "#f6f1ea",
        travertine: "#f6f1ea",
        sand: "#a47e53",
        "sand-dark": "#85633c",
        espresso: "#2c241e",
        "deep-grey": "#2c241e",
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Quicksand', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '8': '8px',
      }
    },
  },
  plugins: [],
}
