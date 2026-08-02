/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        love: {
          50: '#fff5f6',
          100: '#ffebeb',
          200: '#ffd6dc',
          300: '#ffa3b1',
          400: '#ff6680',
          500: '#ff4d6d',
          600: '#ff758f',
          700: '#ff8fa3',
          cream: '#fdfbf7', // Warm cozy background cream
          lavender: '#f8f4ff', // Soft lavender background
          blush: '#fff0f3', // Blush pastel pink background
        }
      },
      fontFamily: {
        handwritten: ['"Playwrite IT Moderna"', '"Sacramento"', 'cursive'],
        cozy: ['"Quicksand"', 'sans-serif'],
        serifPlay: ['"Playfair Display"', 'serif'],
      },
      keyframes: {
        heartFloat: {
          '0%': { transform: 'translateY(0) scale(0.8) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.8' },
          '90%': { opacity: '0.8' },
          '100%': { transform: 'translateY(-100vh) scale(1.3) rotate(360deg)', opacity: '0' },
        },
        wiggle: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-4px) rotate(-1deg)' },
          '75%': { transform: 'translateX(4px) rotate(1deg)' },
        }
      },
      animation: {
        'heart-float': 'heartFloat 10s infinite linear',
        'wiggle': 'wiggle 0.3s ease-in-out',
      }
    },
  },
  plugins: [],
}
