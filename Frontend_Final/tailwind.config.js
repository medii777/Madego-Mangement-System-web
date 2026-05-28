/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: 'sans-serif', // This sets the default font family to sans-serif
      },
    },
  },
  plugins: [require("tailwind-scrollbar")],
  variants: {
    extend: {
      display: ["focus-group"],
    },
  },
};
