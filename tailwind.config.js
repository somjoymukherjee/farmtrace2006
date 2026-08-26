/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        farm: {
          dark: '#0B130E',
          card: '#121F17',
          accent: '#10B981',
          emerald: '#059669',
          amber: '#F59E0B',
          earth: '#92400E',
          sky: '#38BDF8',
          purple: '#8B5CF6',
          slate: '#1E293B',
          border: '#1E3A2B'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace']
      }
    },
  },
  plugins: [],
}
