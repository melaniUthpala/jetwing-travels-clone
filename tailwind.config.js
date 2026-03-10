/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        raleway: ['Raleway', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
        playfair: ['"Playfair Display"', 'serif'],
      },
      colors: {
        jetPrimary: '#C8902A',
        jetDark: '#1a1a1a',
        jetGray: '#333333',
        jetLight: '#f8f5f0',
        jetGold: '#C8902A',
        jetGreen: '#2a6049',
      },
    },
  },
  plugins: [],
}
