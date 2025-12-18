/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f172a',
        muted: '#64748b',
        surface: '#f8fafc',
        border: '#e2e8f0',
        primary: {
          DEFAULT: '#2563eb',
          50: '#e0ebff',
          100: '#c7d8ff',
          200: '#9cb8ff',
          300: '#7098ff',
          400: '#4d7cf6',
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1840b5',
          800: '#153792',
          900: '#122f76',
        },
        success: '#16a34a',
        warning: '#f59e0b',
        danger: '#e11d48',
      },
      fontFamily: {
        sans: ['"Manrope"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -24px rgba(15,23,42,0.45)',
      },
    },
  },
  plugins: [],
}
