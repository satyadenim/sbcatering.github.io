/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Space-separated RGB vars ensure Tailwind opacity modifiers (/80, /95, etc.)
        // work seamlessly in both Light (Porcelain Alabaster default) and Dark (Deep Pine Night) modes.
        charcoal: {
          DEFAULT: 'rgb(var(--bg-canvas-rgb) / <alpha-value>)',
          deep: 'rgb(var(--bg-deep-rgb) / <alpha-value>)',
          soft: 'rgb(var(--bg-soft-rgb) / <alpha-value>)',
          card: 'rgb(var(--bg-card-rgb) / <alpha-value>)',
          border: 'rgb(var(--border-subtle-rgb) / <alpha-value>)',
        },
        maroon: {
          DEFAULT: '#0F4C45',
          deep: '#082E2A',
          rich: '#16685E',
          soft: '#1F7D71',
        },
        gold: {
          DEFAULT: '#C25E3B',
          light: '#E08B66',
          muted: '#9D4829',
          dim: '#73341D',
        },
        saffron: {
          DEFAULT: '#247569',
          warm: '#3B9486',
          deep: '#18544B',
        },
        ivory: {
          DEFAULT: 'rgb(var(--text-primary-rgb) / <alpha-value>)',
          warm: 'rgb(var(--bg-linen-rgb) / <alpha-value>)',
          muted: 'rgb(var(--text-muted-rgb) / <alpha-value>)',
        },
        ink: {
          DEFAULT: '#152522',
          muted: '#4A5F5A',
        },
        emeraldCourtyard: {
          DEFAULT: '#0F4C45',
          dark: '#082E2A',
          mid: '#16685E',
          mist: '#E6EFEA',
          soft: '#D3E3DC',
        },
        terracotta: {
          DEFAULT: '#C25E3B',
          light: '#E08B66',
          deep: '#964126',
          tint: '#F9ECE6',
        },
        porcelain: {
          DEFAULT: '#FBF8F1',
          linen: '#F2ECE0',
          paper: '#FFFFFF',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        serif: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        royal: '0 22px 48px -22px rgba(8, 46, 42, 0.22), 0 0 0 1px rgba(15, 76, 69, 0.08)',
        gold: '0 12px 26px -10px rgba(194, 94, 59, 0.36)',
        ivory: '0 16px 36px -20px rgba(8, 46, 42, 0.14)',
        courtyard: '0 30px 64px -26px rgba(8, 46, 42, 0.26)',
      },
      backgroundImage: {
        'royal-radial':
          'linear-gradient(150deg, var(--hero-start) 0%, var(--hero-mid) 58%, var(--hero-end) 100%)',
        'gold-sheen':
          'linear-gradient(120deg, #9D4829 0%, #C25E3B 34%, #EDA78A 54%, #C25E3B 74%, #7A351D 100%)',
        'emerald-band':
          'radial-gradient(ellipse at 12% 0%, #196B60 0%, #0F4C45 54%, #072824 100%)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'spin-ultra-slow': 'spin 72s linear infinite',
        'spin-thali': 'spin 48s linear infinite',
        'logo-shine': 'logoShine 5s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        logoShine: {
          '0%, 62%': { transform: 'translateX(-130%) skewX(-18deg)' },
          '100%': { transform: 'translateX(190%) skewX(-18deg)' },
        },
      },
    },
  },
  plugins: [],
};
