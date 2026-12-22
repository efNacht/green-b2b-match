/** @type {import('tailwindcss').Config} */
const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: c('bg'),
        surface: c('surface'),
        rail: c('rail'),
        sunken: c('sunken'),
        line: c('line'),
        'line-strong': c('line-strong'),
        ink: c('ink'),
        'ink-2': c('ink-2'),
        'ink-3': c('ink-3'),
        accent: c('accent'),
        'accent-hover': c('accent-hover'),
        'accent-ink': c('accent-ink'),
        'accent-soft': c('accent-soft'),
        warn: c('warn'),
        'warn-soft': c('warn-soft'),
        crit: c('crit'),
        'crit-soft': c('crit-soft'),
      },
      fontFamily: {
        sans: ['"Geist Variable"', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
      fontSize: {
        xs: ['12px', '16px'],
        sm: ['13px', '18px'],
        base: ['14px', '20px'],
        md: ['16px', '24px'],
        lg: ['18px', '26px'],
        xl: ['22px', '28px'],
        '2xl': ['28px', '34px'],
      },
      borderRadius: { DEFAULT: '6px', sm: '4px', md: '6px', lg: '8px', xl: '12px' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
