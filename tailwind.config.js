// tailwind.config.js
const defaultTheme = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'boho-bg': '#FBF9F4', // A warm off-white
        'boho-text': '#5D544D', // A dark, earthy brown
        'boho-primary': '#B88B78', // A muted terracotta/clay color
        'boho-secondary': '#8A9A8C', // A soft sage/olive green
        'boho-accent': '#D4A276', // A warm honey/gold
      },
      fontFamily: {
        serif: ['"Playfair Display"', ...defaultTheme.fontFamily.serif],
        sans: ['"Lato"', ...defaultTheme.fontFamily.sans],
      },
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
