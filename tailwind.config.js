/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Spline Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        // warm "doorstep at dawn" palette
        clay: '#3a160e',
        terracotta: '#6b2d1f',
        ember: '#c4622d',
        marigold: '#f2a93b',
        cream: '#fdf6e3',
        kumkum: '#b9123e',
      },
      boxShadow: {
        sheet: '0 -18px 40px -12px rgba(0,0,0,0.55)',
      },
    },
  },
  plugins: [],
}
