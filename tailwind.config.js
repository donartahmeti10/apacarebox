/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        primary: "#3B82F6", // Light blue
        secondary: "#E5E7EB", // Light gray
        background: "#F9FAFB", // Off-white
      },
    },
  },
  plugins: [],
};