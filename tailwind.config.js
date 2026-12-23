/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Roboto Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        mono: ['"Roboto Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        bg: 'rgb(var(--color-bg) / <alpha-value>)',
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        surface2: 'rgb(var(--color-surface-2) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        subtle: 'rgb(var(--color-subtle) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        highlight: 'rgb(var(--color-highlight) / <alpha-value>)',
        arsenal: 'rgb(var(--color-arsenal) / <alpha-value>)',
      },
      boxShadow: {
        card: '0 1px 2px rgb(20 18 12 / 0.04), 0 16px 36px -26px rgb(20 18 12 / 0.22)',
        lift: '0 2px 4px rgb(20 18 12 / 0.05), 0 24px 44px -24px rgb(20 18 12 / 0.26)',
        nav: '0 1px 2px rgb(20 18 12 / 0.05), 0 14px 30px -14px rgb(20 18 12 / 0.2)',
      },
    },
  },
  plugins: [],
};
