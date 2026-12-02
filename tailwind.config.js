/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        void: {
          950: '#08070D',
          900: '#0B0912',
          800: '#120E1B',
          700: '#160D22',
          600: '#1E1329',
        },
        neon: {
          pink: '#411fff',
          magenta: '#2a1bff',
          violet: '#463aed',
        },
        primary: {
          50: '#FFE4EF',
          100: '#c1f8ff',
          200: '#8fc3ff',
          300: '#745cff',
          400: '#3a7fff',
          500: '#1f6dff',
          600: '#1232e8',
          700: '#4a0bc0',
          800: '#480a98',
          900: '#2a0a73',
        },
        secondary: {
          50: '#FFE4EF',
          100: '#c1f8ff',
          200: '#8fc3ff',
          300: '#745cff',
          400: '#3a7fff',
          500: '#1f6dff',
          600: '#1232e8',
          700: '#4a0bc0',
          800: '#480a98',
          900: '#2a0a73',
        },
        accent: {
          50: '#F1E9FE',
          100: '#DFCCFC',
          200: '#BFA0F9',
          300: '#9E74F3',
          400: '#7C3AED',
          500: '#6425D6',
          600: '#4F1CB0',
          700: '#3D178A',
          800: '#2C1266',
          900: '#1D0E45',
        },
        success: {
          400: '#34E7A6',
          500: '#12C589',
          600: '#0DA070',
        },
        warning: {
          400: '#FFC24B',
          500: '#F5A623',
          600: '#D6870F',
        },
        error: {
          400: '#5ce7ff',
          500: '#3196f5',
          600: '#1a55d3',
        },
      },
      boxShadow: {
        'neon-pink': '0 0 20px rgba(31, 248, 255, 0.45), 0 0 60px rgba(31, 136, 255, 0.15)',
        'neon-violet': '0 0 20px rgba(58, 91, 237, 0.45), 0 0 60px rgba(124,58,237,0.15)',
        'neon-magenta': '0 0 20px rgba(61, 27, 255, 0.4), 0 0 60px rgba(27, 42, 255, 0.12)',
        glass: '0 8px 32px rgba(10, 10, 10, 0.35)',
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        'spin-slow': 'spin 14s linear infinite',
        'gradient-move': 'gradient-move 6s ease infinite',
        blink: 'blink 1.4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-18px) translateX(6px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'gradient-move': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
      },
    },
  },
  plugins: [],
};
