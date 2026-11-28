/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0B0D11',
          surface: '#12161D',
          card: '#181E27',
          border: '#283241',
          gold: '#E0B547',
          'gold-light': '#F3D27A',
          'gold-dark': '#B88A24',
          silver: '#D1D9E6',
          'silver-light': '#F1F5F9',
          muted: '#8E9BAE',
          red: '#EF4444'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Montserrat', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
