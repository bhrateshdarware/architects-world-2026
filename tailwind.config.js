/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Satoshi"', '"Figtree"', '"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Satoshi"', '"Figtree"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        espresso: '#6B5140',
        espressoDeep: '#4A3629',
        mocha: '#F5EEDB',
        paleChoc: '#F1EAE0',
      },
    },
  },
  plugins: [],
}
