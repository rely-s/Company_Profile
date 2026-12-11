/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: { colors: { navy: '#17243B', blue: '#477BCE', mist: '#F5F7FA' }, fontFamily: { heading: ['Manrope', 'sans-serif'], sans: ['Inter', 'sans-serif'] } } },
  plugins: [],
}
