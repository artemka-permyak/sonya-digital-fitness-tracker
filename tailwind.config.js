/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#FAFAFA',
          dark: '#0B0B0F',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#16161D',
        },
        card: {
          DEFAULT: '#FFFFFF',
          dark: '#1C1C26',
        },
        border: {
          DEFAULT: '#E5E7EB',
          dark: '#262633',
        },
        foreground: {
          DEFAULT: '#0B0B0F',
          dark: '#F5F5F7',
        },
        muted: {
          DEFAULT: '#6B7280',
          dark: '#8A8A99',
        },
        primary: {
          DEFAULT: '#FF4D2E',
          dark: '#FF6A4D',
        },
        'primary-foreground': {
          DEFAULT: '#FFFFFF',
          dark: '#FFFFFF',
        },
        success: {
          DEFAULT: '#16A34A',
          dark: '#22C55E',
        },
        danger: {
          DEFAULT: '#DC2626',
          dark: '#F87171',
        },
      },
      fontFamily: {
        sans: ['System'],
      },
    },
  },
  plugins: [],
};
