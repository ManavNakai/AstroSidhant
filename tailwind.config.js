/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        'xs': '475px',
      },
      colors: {
        celestial: {
          dark: '#08112F',
          light: '#1e3a8a',
          accent: '#ffd700',
        }
      },
      backgroundImage: {
        'gradient-cosmic': 'linear-gradient(135deg, #08112F 0%, #1e3a8a 100%)',
      }
    },
  },
  plugins: [],
};