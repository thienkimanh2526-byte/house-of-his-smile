/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './selftest.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07060a',
        charcoal: '#15121a',
        burgundy: {
          DEFAULT: '#5c1a2b',
          light: '#7a2236',
        },
        violet: {
          DEFAULT: '#2a1838',
          light: '#4b2a63',
        },
        bone: '#e8e0d8',
        ash: '#8f8796',
        candle: '#e8b86a',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['system-ui', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
