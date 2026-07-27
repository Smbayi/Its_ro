/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        rose: {
          soft: '#ffd6e7',
          pastel: '#ffb6c8',
          blush: '#ff8fab',
        },
        rouge: {
          deep: '#8b1e3f',
          wine: '#6b1434',
          velvet: '#a61c4a',
        },
        dore: {
          soft: '#f5e6c8',
          light: '#e8c98a',
          rich: '#c9a227',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Nunito"', 'system-ui', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive'],
        handwritten: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        soft: '0 10px 40px rgba(139, 30, 63, 0.15)',
        glow: '0 0 40px rgba(255, 143, 171, 0.45)',
        gold: '0 0 30px rgba(201, 162, 39, 0.35)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
