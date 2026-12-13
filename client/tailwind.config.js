/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { brand: { DEFAULT: "#8a33fd", dark: "#7222d9" } },
      fontFamily: { sans: ["Urbanist", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
