/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0095D9',
          50: '#E6F6FD',
          100: '#CCEDFB',
          200: '#99DBF7',
          300: '#66C9F3',
          400: '#33B7EF',
          500: '#0095D9',
          600: '#0077AE',
          700: '#005A83',
          800: '#003C57',
          900: '#001E2C',
        },
        navy: {
          DEFAULT: '#003B73',
          50: '#E6EDF5',
          100: '#CCDBEB',
          200: '#99B7D7',
          300: '#6693C3',
          400: '#336FAF',
          500: '#003B73',
          600: '#002F5C',
          700: '#002345',
          800: '#00172E',
          900: '#000C17',
        },
        ink: '#111827',
        ice: '#F0F8FF',
        success: '#16A34A',
        pending: '#F59E0B',
        danger: '#DC2626',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(17,24,39,0.04), 0 8px 24px -12px rgba(0,59,115,0.18)',
        lift: '0 12px 32px -12px rgba(0,59,115,0.35)',
      },
      borderRadius: { xl2: '1.25rem' },
      keyframes: {
        'fade-up': {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        'slide-in': {
          '0%': { opacity: 0, transform: 'translateY(24px) scale(.98)' },
          '100%': { opacity: 1, transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        'fade-up': 'fade-up .35s ease-out both',
        'slide-in': 'slide-in .25s ease-out both',
      },
    },
  },
  plugins: [],
};
