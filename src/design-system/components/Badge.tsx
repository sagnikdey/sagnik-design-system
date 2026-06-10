import React from 'react';

/**
 * Badge — mirrors Figma component set exactly:
 *   sentiment: neutral | positive | informative | negative | warning
 *   text:      yes (pill with label) | no (dot only)
 *   contrast:  high | default | low
 *
 * Figma: 16×16 pill, Radius/circle, padding Gap/xs, font 12px
 *
 * @example
 * <Badge sentiment="positive" contrast="high">3</Badge>
 * <Badge sentiment="negative" contrast="default">!</Badge>
 * <Badge sentiment="informative" dot />
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type BadgeSentiment = 'neutral' | 'positive' | 'informative' | 'negative' | 'warning';
export type BadgeContrast = 'high' | 'default' | 'low';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  sentiment?: BadgeSentiment;
  contrast?: BadgeContrast;
  /** Render as dot-only (no text) — maps to Figma text=no */
  dot?: boolean;
  children?: React.ReactNode;
}

// ---------------------------------------------------------------------------
// Token maps — all values reference tokens.css variables
// ---------------------------------------------------------------------------

const bgTokens: Record<BadgeSentiment, Record<'high' | 'default', string>> = {
  neutral: {
    high:    'var(--color-type-black-primary)',
    default: 'var(--color-grey-main)',
  },
  positive: {
    high:    'var(--color-utility-success-main)',
    default: 'var(--color-utility-success-light)',
  },
  informative: {
    high:    'var(--color-utility-information-main)',
    default: 'var(--color-utility-information-light)',
  },
  negative: {
    high:    'var(--color-utility-error-main)',
    default: 'var(--color-utility-error-light)',
  },
  warning: {
    high:    'var(--color-utility-warning-main)',
    default: 'var(--color-utility-warning-light)',
  },
};

function getBgVar(sentiment: BadgeSentiment, contrast: BadgeContrast): string {
  if (contrast === 'low') return bgTokens[sentiment].default;
  return bgTokens[sentiment][contrast === 'high' ? 'high' : 'default'];
}

function getTextVar(sentiment: BadgeSentiment, contrast: BadgeContrast): string {
  if (sentiment === 'neutral' && contrast === 'high') {
    return 'var(--color-surface-base)';
  }
  return 'var(--color-type-black-primary)';
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function Badge({
  sentiment = 'neutral',
  contrast = 'high',
  dot = false,
  children,
  className = '',
  style,
  ...rest
}: BadgeProps) {
  const bg = getBgVar(sentiment, contrast);
  const color = getTextVar(sentiment, contrast);

  if (dot) {
    return (
      <span
        className={`inline-flex items-center justify-center w-4 h-4 p-(--gap-xs) ${className}`}
        style={style}
        {...rest}
      >
        <span
          className="w-2 h-2 rounded-(--radius-circle) shrink-0"
          style={{ backgroundColor: bg }}
          aria-hidden="true"
        />
      </span>
    );
  }

  return (
    <span
      className={[
        'inline-flex items-center justify-center',
        'min-w-4 h-4 px-(--gap-xs)',
        'rounded-(--radius-circle)',
        'text-xs leading-4 font-normal',
        className,
      ].filter(Boolean).join(' ')}
      style={{ backgroundColor: bg, color, ...style }}
      {...rest}
    >
      {children}
    </span>
  );
}
