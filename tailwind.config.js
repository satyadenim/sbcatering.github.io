/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Upgraded signature palette:
        // #101827 (Midnight Slate Navy) | #087F5B (Jewel Emerald) | #E6C78B (Champagne Gold)
        charcoal: {
          DEFAULT: 'rgb(var(--bg-canvas-rgb) / <alpha-value>)',
          deep: 'rgb(var(--bg-deep-rgb) / <alpha-value>)',
          soft: 'rgb(var(--bg-soft-rgb) / <alpha-value>)',
          card: 'rgb(var(--bg-card-rgb) / <alpha-value>)',
          border: 'rgb(var(--border-subtle-rgb) / <alpha-value>)',
        },
        maroon: {
          DEFAULT: '#087F5B', // Jewel Emerald primary
          deep: '#101827',    // Midnight Slate Navy anchor
          rich: '#0B966C',
          soft: '#12B886',
        },
        gold: {
          DEFAULT: '#E6C78B', // Luminous Champagne Gold
          light: '#F3DEB0',
          muted: '#B58F48',
          dim: '#876830',
        },
        saffron: {
          DEFAULT: '#087F5B',
          warm: '#12B886',
          deep: '#055B41',
        },
        ivory: {
          DEFAULT: 'rgb(var(--text-primary-rgb) / <alpha-value>)',
          warm: 'rgb(var(--bg-linen-rgb) / <alpha-value>)',
          muted: 'rgb(var(--text-muted-rgb) / <alpha-value>)',
        },
        ink: {
          DEFAULT: '#101827',
          muted: '#425064',
        },
        navy: {
          DEFAULT: '#101827',
          deep: '#0B111C',
          card: '#18243A',
        },
        jewel: {
          DEFAULT: '#087F5B',
          deep: '#055B41',
          bright: '#12B886',
          tint: '#E8F3EE',
        },
        champagne: {
          DEFAULT: '#E6C78B',
          light: '#F5E3BC',
          deep: '#9A742E',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        serif: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        royal: '0 24px 52px -20px rgba(16, 24, 39, 0.28), 0 0 0 1px rgba(230, 199, 139, 0.25)',
        gold: '0 14px 32px -12px rgba(230, 199, 139, 0.42)',
        emerald: '0 14px 32px -10px rgba(8, 127, 91, 0.36)',
        ivory: '0 16px 38px -20px rgba(16, 24, 39, 0.16)',
        courtyard: '0 30px 64px -26px rgba(16, 24, 39, 0.28)',
      },
      backgroundImage: {
        'royal-radial':
          'linear-gradient(148deg, var(--hero-start) 0%, var(--hero-mid) 58%, var(--hero-end) 100%)',
        'gold-sheen':
          'linear-gradient(120deg, #B58F48 0%, #E6C78B 36%, #FFF1CE 54%, #E6C78B 72%, #8F6D32 100%)',
        'emerald-band':
          'radial-gradient(ellipse at 14% 0%, #0A8F67 0%, #087F5B 42%, #101827 100%)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'spin-ultra-slow': 'spin 72s linear infinite',
        'spin-thali': 'spin 48s linear infinite',
        'logo-shine': 'logoShine 4.2s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        logoShine: {
          '0%, 55%': { transform: 'translateX(-140%) skewX(-20deg)' },
          '100%': { transform: 'translateX(200%) skewX(-20deg)' },
        },
      },
    },
  },
  plugins: [],
};
