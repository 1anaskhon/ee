/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        swallow: {
          turquoise: '#0F9DB5',
          lapis: '#1D3C78',
          gold: '#E5A823',
          pomegranate: '#B8324A',
          cream: '#FBF5E9',
        },
      },
      fontFamily: {
        sans: ['Manrope', 'DM Sans', 'sans-serif'],
        mono: ['Roboto Mono', 'monospace'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(29, 60, 120, 0.08)',
        card: '0 8px 28px rgba(29, 60, 120, 0.07)',
      },
    },
  },
  plugins: [],
};
