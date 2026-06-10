import React from 'react';

/**
 * Typography — mirrors Figma typescale (4092:12768):
 *   H1–H6, Paragraph 1/2, Subtitle 1/2, Caption, Overline, Button, Display
 *
 * Styles use CSS variables from tokens.css (type set/*).
 *
 * @example
 * <Typography variant="h1">Heading 1</Typography>
 * <Typography variant="h1" weight="bold">Heading 1</Typography>
 * <Typography variant="paragraph1" color="secondary">Body text</Typography>
 * <Typography variant="overline">Section label</Typography>
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type TypographyVariant =
  | 'display'
  | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  | 'paragraph1' | 'paragraph2'
  | 'subtitle1'  | 'subtitle2'
  | 'caption'    | 'overline'   | 'button-label';

export type TypographyWeight = 'regular' | 'medium' | 'semibold' | 'bold' | 'black';

export type TypographyColor =
  | 'primary' | 'secondary' | 'tertiary' | 'disabled'
  | 'inherit'
  | 'error'   | 'success'   | 'warning'  | 'info';

export interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TypographyVariant;
  /** Override default weight for the variant */
  weight?: TypographyWeight;
  color?: TypographyColor;
  /** Override the rendered HTML element */
  as?: React.ElementType;
  /** Truncate text to one line with ellipsis */
  truncate?: boolean;
  /** Clamp to N lines */
  clamp?: number;
  /** Align text */
  align?: 'left' | 'center' | 'right';
}

// ---------------------------------------------------------------------------
// Token maps — Figma typescale specs via CSS variables
// ---------------------------------------------------------------------------

interface TypeSpec {
  fontSize: string;
  lineHeight: string;
  letterSpacing: string;
  textTransform?: 'uppercase';
}

const typeSpecs: Record<TypographyVariant, TypeSpec> = {
  display: {
    fontSize: 'var(--type-set-display-size)',
    lineHeight: 'var(--type-set-display-line-height)',
    letterSpacing: 'var(--type-set-display-letter-spacing)',
  },
  h1: {
    fontSize: 'var(--type-set-h1-size)',
    lineHeight: 'var(--type-set-h1-line-height)',
    letterSpacing: 'var(--type-set-h1-letter-spacing)',
  },
  h2: {
    fontSize: 'var(--type-set-h2-size)',
    lineHeight: 'var(--type-set-h2-line-height)',
    letterSpacing: 'var(--type-set-h2-letter-spacing)',
  },
  h3: {
    fontSize: 'var(--type-set-h3-size)',
    lineHeight: 'var(--type-set-h3-line-height)',
    letterSpacing: 'var(--type-set-h3-letter-spacing)',
  },
  h4: {
    fontSize: 'var(--type-set-h4-size)',
    lineHeight: 'var(--type-set-h4-line-height)',
    letterSpacing: 'var(--type-set-h4-letter-spacing)',
  },
  h5: {
    fontSize: 'var(--type-set-h5-size)',
    lineHeight: 'var(--type-set-h5-line-height)',
    letterSpacing: 'var(--type-set-h5-letter-spacing)',
  },
  h6: {
    fontSize: 'var(--type-set-h6-size)',
    lineHeight: 'var(--type-set-h6-line-height)',
    letterSpacing: 'var(--type-set-h6-letter-spacing)',
  },
  paragraph1: {
    fontSize: 'var(--type-set-paragraph1-size)',
    lineHeight: 'var(--type-set-paragraph1-line-height)',
    letterSpacing: 'var(--type-set-paragraph1-letter-spacing)',
  },
  paragraph2: {
    fontSize: 'var(--type-set-paragraph2-size)',
    lineHeight: 'var(--type-set-paragraph2-line-height)',
    letterSpacing: 'var(--type-set-paragraph2-letter-spacing)',
  },
  subtitle1: {
    fontSize: 'var(--type-set-subtitle1-size)',
    lineHeight: 'var(--type-set-subtitle1-line-height)',
    letterSpacing: 'var(--type-set-subtitle1-letter-spacing)',
  },
  subtitle2: {
    fontSize: 'var(--type-set-subtitle2-size)',
    lineHeight: 'var(--type-set-subtitle2-line-height)',
    letterSpacing: 'var(--type-set-subtitle2-letter-spacing)',
  },
  caption: {
    fontSize: 'var(--type-set-caption-size)',
    lineHeight: 'var(--type-set-caption-line-height)',
    letterSpacing: 'var(--type-set-caption-letter-spacing)',
  },
  overline: {
    fontSize: 'var(--type-set-overline-size)',
    lineHeight: 'var(--type-set-overline-line-height)',
    letterSpacing: 'var(--type-set-overline-letter-spacing)',
    textTransform: 'uppercase',
  },
  'button-label': {
    fontSize: 'var(--type-set-button-label-size)',
    lineHeight: 'var(--type-set-button-label-line-height)',
    letterSpacing: 'var(--type-set-button-label-letter-spacing)',
    textTransform: 'uppercase',
  },
};

const weightValues: Record<TypographyWeight, number> = {
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  black: 900,
};

const defaultWeights: Record<TypographyVariant, TypographyWeight> = {
  display: 'black',
  h1: 'regular',
  h2: 'regular',
  h3: 'regular',
  h4: 'regular',
  h5: 'regular',
  h6: 'regular',
  paragraph1: 'regular',
  paragraph2: 'regular',
  subtitle1: 'semibold',
  subtitle2: 'semibold',
  caption: 'regular',
  overline: 'semibold',
  'button-label': 'bold',
};

const defaultElements: Record<TypographyVariant, React.ElementType> = {
  display: 'h1',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  paragraph1: 'p',
  paragraph2: 'p',
  subtitle1: 'p',
  subtitle2: 'p',
  caption: 'span',
  overline: 'span',
  'button-label': 'span',
};

const colorVars: Record<TypographyColor, string> = {
  primary:   'var(--color-content-primary)',
  secondary: 'var(--color-content-secondary)',
  tertiary:  'var(--color-content-tertiary)',
  disabled:  'var(--color-content-disabled)',
  inherit:   'inherit',
  error:     'var(--color-utility-error-dark)',
  success:   'var(--color-utility-success-dark)',
  warning:   'var(--color-utility-warning-dark)',
  info:      'var(--color-utility-information-dark)',
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function Typography({
  variant = 'paragraph1',
  weight,
  color = 'primary',
  as,
  truncate = false,
  clamp,
  align,
  children,
  className = '',
  style,
  ...rest
}: TypographyProps) {
  const Component = as ?? defaultElements[variant];
  const spec = typeSpecs[variant];
  const resolvedWeight = weight ?? defaultWeights[variant];

  const clampStyle = clamp
    ? {
        display: '-webkit-box',
        WebkitBoxOrient: 'vertical' as const,
        WebkitLineClamp: clamp,
        overflow: 'hidden',
      }
    : {};

  return (
    <Component
      className={[
        truncate ? 'truncate' : '',
        align === 'left' ? 'text-left' : '',
        align === 'center' ? 'text-center' : '',
        align === 'right' ? 'text-right' : '',
        className,
      ].filter(Boolean).join(' ')}
      style={{
        fontFamily: 'var(--font-inter)',
        fontSize: spec.fontSize,
        lineHeight: spec.lineHeight,
        letterSpacing: spec.letterSpacing,
        fontWeight: weightValues[resolvedWeight],
        textTransform: spec.textTransform,
        color: colorVars[color],
        ...clampStyle,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Component>
  );
}
