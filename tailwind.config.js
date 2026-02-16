/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        background: '#010104', // Hitam pekat dengan sentuhan biru/ungu sangat gelap
        surface: '#0a0a0f',
        primary: {
          DEFAULT: '#a855f7', // Brighter Purple
          glow: 'rgba(168, 85, 247, 0.4)',
        },
        secondary: {
          DEFAULT: '#ec4899', // Hot Pink
          glow: 'rgba(236, 72, 153, 0.4)',
        },
        accent: {
          DEFAULT: '#06b6d4', // Neon Cyan
          glow: 'rgba(6, 182, 212, 0.4)',
        }
      },
      animation: {
        'blob': 'blob 10s infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          from: { backgroundPosition: '0 0' },
          to: { backgroundPosition: '-200% 0' },
        }
      }
    },
  },
  plugins: [],
}