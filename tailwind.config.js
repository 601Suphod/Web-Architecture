/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#111111', soft: '#2a2a2a', muted: '#525252', light: '#737373' },
        paper: { DEFAULT: '#ffffff', soft: '#f7f6f3', warm: '#efece4' },
        line: { DEFAULT: '#e5e3de', soft: '#efedea' },
        accent: { DEFAULT: '#8b6f47', dark: '#6b5535', soft: '#b8a17f' },
        // keep stone for grays — adjusted to warm neutral
        stone: {
          50: '#fafaf8',
          100: '#f5f4f0',
          200: '#e5e3de',
          300: '#cfcdc5',
          400: '#a3a098',
          500: '#737069',
          600: '#525049',
          700: '#3a3833',
          800: '#252320',
          900: '#171614',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'var(--font-thai)', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        'h1': ['clamp(2.25rem, 4.5vw, 3.75rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'h2': ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        'h3': ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.3', letterSpacing: '-0.005em' }],
        'lead': ['1.125rem', { lineHeight: '1.7' }],
      },
      maxWidth: { container: '1280px', prose2: '70ch' },
      animation: {
        'fade-in': 'fadeIn .6s ease-out both',
        'fade-up': 'fadeUp .7s cubic-bezier(.2,.7,.2,1) both',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        fadeUp: { '0%': { opacity: 0, transform: 'translateY(20px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
      },
    },
  },
  plugins: [],
};
