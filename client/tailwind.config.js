/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sand: { 50: '#FAF8F5', 100: '#F2ECE4', 200: '#E5DACB', 300: '#D2C0AA' },
        terracotta: { 500: '#C06C4E', 600: '#A5573C' },
        charcoal: '#22211F',
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
