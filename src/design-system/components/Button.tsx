import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { Icon } from './Icon';

/**
 * Button — mirrors Figma component sets exactly:
 *   buttonStandard  → size="md" + label + optional icons
 *   buttonSmall     → size="sm" + label + optional icons
 *   buttonIcon      → iconOnly (no children, just icon prop)
 *   buttonNumber    → number prop (compact 48×48 numeric label)
 *
 * Figma Type → variant: 'fill' | 'outline' | 'ghost'
 * Figma State → handled via CSS :hover/:active/:focus-visible/:disabled
 *
 * @example
 * import { ArrowRight, Plus } from 'lucide-react'
 *
 * <Button variant="fill" iconLeft={Plus}>Add item</Button>
 * <Button variant="outline" iconRight={ArrowRight}>Continue</Button>
 * <Button variant="ghost" size="sm">Cancel</Button>
 * <Button variant="fill" icon={Plus} aria-label="Add" />
 * <Button variant="outline" number={3} />
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type ButtonVariant = 'fill' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  /** Lucide icon rendered before the label (Standard/Small) */
  iconLeft?: LucideIcon;
  /** Lucide icon rendered after the label (Standard/Small) */
  iconRight?: LucideIcon;
  /** Icon-only mode (buttonIcon) — renders a 48×48 square icon button */
  icon?: LucideIcon;
  /** Number mode (buttonNumber) — renders a 48×48 compact numeric button */
  number?: number | string;
}

// ---------------------------------------------------------------------------
// Style maps — all tokens reference tokens.css variables
// ---------------------------------------------------------------------------

const variantStyles: Record<ButtonVariant, string> = {
  fill: `
    bg-(--color-interactive-default-active)
    text-(--color-surface-base)
    hover:bg-(--color-interactive-default-hover)
    active:bg-(--color-interactive-default-pressed)
    focus-visible:bg-(--color-interactive-default-focused)
    disabled:bg-(--color-interactive-default-disabled) disabled:cursor-not-allowed
  `,
  outline: `
    bg-transparent
    border border-(--color-interactive-default-active)
    text-(--color-interactive-default-active)
    hover:border-(--color-interactive-default-hover) hover:text-(--color-interactive-default-hover)
    active:border-(--color-interactive-default-pressed) active:text-(--color-interactive-default-pressed)
    focus-visible:border-(--color-interactive-default-focused) focus-visible:text-(--color-interactive-default-focused)
    disabled:border-(--color-interactive-default-disabled) disabled:text-(--color-interactive-default-disabled) disabled:cursor-not-allowed
  `,
  ghost: `
    bg-transparent
    text-(--color-interactive-default-active)
    hover:text-(--color-interactive-default-hover) hover:bg-(--button-outline-ghost-hover-bg)
    active:text-(--color-interactive-default-pressed) active:bg-(--button-outline-ghost-hover-bg)
    focus-visible:text-(--color-interactive-default-focused)
    disabled:text-(--color-interactive-default-disabled) disabled:cursor-not-allowed
  `,
};

/**
 * Standard (md): height 48px, padding 24px/16px, gap 8px, radius circle
 * Small (sm): height 32px, padding 16px/8px, gap 8px, radius circle
 */
const sizeStyles: Record<ButtonSize, string> = {
  sm: `h-(--button-height-sm) px-(--gap-lg) py-(--gap-sm) gap-(--gap-sm) rounded-(--radius-circle)`,
  md: `h-(--button-height-md) px-(--gap-xl) py-(--gap-lg) gap-(--gap-sm) rounded-(--radius-circle)`,
};

/** Icon-only: 48×48 square, centered content */
const iconOnlyStyle = `w-(--button-height-md) h-(--button-height-md) p-0 rounded-(--radius-circle)`;

/** Number: 48×48 square, centered text */
const numberStyle = `w-(--button-height-md) h-(--button-height-md) p-0 rounded-(--radius-circle)`;

const iconSizeMap: Record<ButtonSize, 'xs' | 'sm' | 'md'> = {
  sm: 'xs',
  md: 'sm',
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'fill',
      size = 'md',
      loading = false,
      fullWidth = false,
      iconLeft,
      iconRight,
      icon,
      number,
      disabled,
      children,
      className = '',
      ...rest
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    const isIconOnly = !!icon && !children && number === undefined;
    const isNumber = number !== undefined;
    const iconColor = variant === 'fill' ? 'inverse' : 'inherit';
    const iconSize = iconSizeMap[size];

    const classes = [
      'inline-flex items-center justify-center',
      'font-bold text-xs uppercase tracking-[1.25px] leading-4',
      'transition-colors duration-200',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-(--color-interactive-default-focused)',
      'select-none',
      variantStyles[variant],
      isIconOnly ? iconOnlyStyle : isNumber ? numberStyle : sizeStyles[size],
      fullWidth ? 'w-full' : '',
      loading ? 'cursor-wait' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={classes}
        aria-busy={loading || undefined}
        {...rest}
      >
        {loading && (
          <svg
            className="animate-spin h-4 w-4 shrink-0"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10"
              stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}

        {!loading && isIconOnly && icon && (
          <Icon icon={icon} size="sm" color={iconColor} />
        )}

        {!loading && isNumber && (
          <span>{number}</span>
        )}

        {!loading && !isIconOnly && !isNumber && (
          <>
            {iconLeft && <Icon icon={iconLeft} size={iconSize} color={iconColor} />}
            {children && <span>{children}</span>}
            {iconRight && <Icon icon={iconRight} size={iconSize} color={iconColor} />}
          </>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
