import type { Config } from 'tailwindcss';

/**
 * Tailwind theme — all values reference Figma variables in tokens.css
 */
const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],

  darkMode: 'class',

  theme: {
    extend: {
      colors: {
        brand: {
          primary: {
            DEFAULT: 'var(--color-brand-primary-main)',
            light:   'var(--color-brand-primary-light)',
            dark:    'var(--color-brand-primary-dark)',
          },
          secondary: {
            DEFAULT: 'var(--color-brand-secondary-main)',
            light:   'var(--color-brand-secondary-light)',
            dark:    'var(--color-brand-secondary-dark)',
          },
        },
        interactive: {
          DEFAULT:  'var(--color-interactive-default-active)',
          active:   'var(--color-interactive-default-active)',
          hover:    'var(--color-interactive-default-hover)',
          pressed:  'var(--color-interactive-default-pressed)',
          focused:  'var(--color-interactive-default-focused)',
          disabled: 'var(--color-interactive-default-disabled)',
          confirmation: {
            DEFAULT:  'var(--color-interactive-confirmation-active)',
            hover:    'var(--color-interactive-confirmation-hover)',
            pressed:  'var(--color-interactive-confirmation-pressed)',
            focused:  'var(--color-interactive-confirmation-focused)',
            disabled: 'var(--color-interactive-confirmation-disabled)',
          },
          destructive: {
            DEFAULT:  'var(--color-interactive-destructive-active)',
            hover:    'var(--color-interactive-destructive-hover)',
            pressed:  'var(--color-interactive-destructive-pressed)',
            focused:  'var(--color-interactive-destructive-focused)',
            disabled: 'var(--color-interactive-destructive-disabled)',
          },
        },
        utility: {
          warning: {
            light:   'var(--color-utility-warning-light)',
            DEFAULT: 'var(--color-utility-warning-main)',
            dark:    'var(--color-utility-warning-dark)',
          },
          information: {
            light:   'var(--color-utility-information-light)',
            DEFAULT: 'var(--color-utility-information-main)',
            dark:    'var(--color-utility-information-dark)',
          },
          success: {
            light:   'var(--color-utility-success-light)',
            DEFAULT: 'var(--color-utility-success-main)',
            dark:    'var(--color-utility-success-dark)',
          },
          error: {
            light:   'var(--color-utility-error-light)',
            DEFAULT: 'var(--color-utility-error-main)',
            dark:    'var(--color-utility-error-dark)',
          },
          stroke: {
            primary:   'var(--color-utility-stroke-primary)',
            secondary: 'var(--color-utility-stroke-secondary)',
            tertiary:  'var(--color-utility-stroke-tertiary)',
          },
        },
        grey: {
          light:   'var(--color-grey-light)',
          DEFAULT: 'var(--color-grey-main)',
          dark:    'var(--color-grey-dark)',
        },
        surface: {
          base:      'var(--color-surface-base)',
          elevated:  'var(--color-surface-elevated)',
          'base-1':  'var(--color-surface-base-plus-1)',
          'base-2':  'var(--color-surface-base-plus-2)',
          line:      'var(--color-surface-line)',
        },
        content: {
          primary:   'var(--color-content-primary)',
          secondary: 'var(--color-content-secondary)',
          tertiary:  'var(--color-content-tertiary)',
          disabled:  'var(--color-content-disabled)',
        },
        /* Component shorthands */
        primary:   { DEFAULT: 'var(--color-brand-primary-main)', light: 'var(--color-brand-primary-light)', dark: 'var(--color-brand-primary-dark)' },
        secondary: { DEFAULT: 'var(--color-brand-secondary-main)', light: 'var(--color-brand-secondary-light)', dark: 'var(--color-brand-secondary-dark)' },
        warning:   { light: 'var(--color-utility-warning-light)', DEFAULT: 'var(--color-utility-warning-main)', dark: 'var(--color-utility-warning-dark)' },
        info:      { light: 'var(--color-utility-information-light)', DEFAULT: 'var(--color-utility-information-main)', dark: 'var(--color-utility-information-dark)' },
        success:   { light: 'var(--color-utility-success-light)', DEFAULT: 'var(--color-utility-success-main)', dark: 'var(--color-utility-success-dark)' },
        error:     { light: 'var(--color-utility-error-light)', DEFAULT: 'var(--color-utility-error-main)', dark: 'var(--color-utility-error-dark)' },
        btn: {
          ghostHover: 'var(--button-outline-ghost-hover-bg)',
        },
      },

      fontFamily: {
        inter:  ['Inter', 'sans-serif'],
        source: ['Source Sans Pro', 'sans-serif'],
        sfpro:  ['SF Pro Text', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },

      spacing: {
        'gap-xxs': 'var(--gap-xxs)',
        'gap-xs':  'var(--gap-xs)',
        'gap-sm':  'var(--gap-sm)',
        'gap-md':  'var(--gap-md)',
        'gap-lg':  'var(--gap-lg)',
        'gap-xl':  'var(--gap-xl)',
        'gap-xxl': 'var(--gap-xxl)',
      },

      borderRadius: {
        xxs:    'var(--radius-xxs)',
        xs:     'var(--radius-xs)',
        sm:     'var(--radius-sm)',
        md:     'var(--radius-md)',
        lg:     'var(--radius-lg)',
        xl:     'var(--radius-xl)',
        xxl:    'var(--radius-xxl)',
        circle: 'var(--radius-circle)',
      },
    },
  },
  plugins: [],
};

export default config;
