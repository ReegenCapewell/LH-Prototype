/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FCFAF9',
        blush: '#D0B8A8',
        blushDark: '#b89e8c',
        charcoal: '#1A1A1A',
        muted: '#4A4A4A',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        script: ['"Alex Brush"', 'cursive'],
        sans: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
