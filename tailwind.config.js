/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Satoshi', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#0d0f14',
        paper: '#f7f8f4',
        ember: '#ff6b35',
        mint: '#6ee7b7',
        aqua: '#67e8f9',
        violet: '#9b87f5',
      },
      boxShadow: {
        glow: '0 20px 80px rgba(103, 232, 249, 0.18)',
        soft: '0 18px 60px rgba(13, 15, 20, 0.12)',
      },
      backgroundImage: {
        grid:
          'linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
