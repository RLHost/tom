/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        beauty: {
          50: '#FAF7F5',
          100: '#F0EBE6',
          200: '#E1D5C9',
          300: '#D1BFA8',
          400: '#C2A987',
          500: '#B39366',
          600: '#A17D4E',
          700: '#85643C',
          800: '#6B5131',
          900: '#4A3B26',
        },
        accent: {
          500: '#E8A598',
          600: '#D98272',
        }
      },
      fontFamily: {
        sans: ['Lato', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      }
    },
  },
  plugins: [],
}