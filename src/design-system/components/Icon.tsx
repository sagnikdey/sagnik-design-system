/**
 * Icon — Lucide wrapper tied to Figma color variables
 */

import React from 'react';
import type { LucideIcon, LucideProps } from 'lucide-react';

export type IconSize  = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type IconColor =
  | 'primary' | 'secondary' | 'tertiary' | 'disabled' | 'inverse'
  | 'brand' | 'brand-light' | 'brand-dark'
  | 'interactive'
  | 'success' | 'warning' | 'error' | 'info'
  | 'inherit';

export interface IconProps extends Omit<LucideProps, 'size' | 'color'> {
  icon:   LucideIcon;
  size?:  IconSize;
  color?: IconColor;
}

const sizeMap: Record<IconSize, number> = {
  xs: 12, sm: 14, md: 16, lg: 20, xl: 24,
};

const colorMap: Record<IconColor, string> = {
  primary:     'var(--color-content-primary)',
  secondary:   'var(--color-content-secondary)',
  tertiary:    'var(--color-content-tertiary)',
  disabled:    'var(--color-content-disabled)',
  inverse:     'var(--color-surface-base)',
  brand:       'var(--color-brand-primary-main)',
  'brand-dark':'var(--color-brand-primary-dark)',
  'brand-light':'var(--color-brand-primary-light)',
  interactive: 'var(--color-interactive-default-active)',
  success:     'var(--color-utility-success-main)',
  warning:     'var(--color-utility-warning-main)',
  error:       'var(--color-utility-error-main)',
  info:        'var(--color-utility-information-main)',
  inherit:     'currentColor',
};

export function Icon({
  icon: LucideIcon,
  size  = 'md',
  color = 'inherit',
  strokeWidth = 1.5,
  className = '',
  'aria-label': ariaLabel,
  ...rest
}: IconProps) {
  return (
    <LucideIcon
      size={sizeMap[size]}
      color={colorMap[color]}
      strokeWidth={strokeWidth}
      className={['shrink-0', className].filter(Boolean).join(' ')}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
      {...rest}
    />
  );
}
