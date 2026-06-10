import React from 'react';
import type { LucideIcon } from 'lucide-react';

/**
 * Input — mirrors Figma component (4111:11489)
 *
 * Structure:
 *   Header: label (12px Medium) + required asterisk + hint (12px Regular)
 *   TextField: 40px height, Radius/xs, border Stroke/Primary, padding Gap/lg × Gap/md
 *   Caption: helper/error text below (12px Regular)
 *
 * @example
 * <Input label="Email" placeholder="you@example.com" />
 * <Input label="Password" required hint="Min 8 characters" />
 * <Input label="Search" iconLeft={Search} iconRight={ArrowRight} />
 * <Input label="Name" error="This field is required" />
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type InputSize = 'md';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  /** Hint text shown beside the label */
  hint?: string;
  /** Caption/helper text below the field */
  caption?: string;
  /** Error message — replaces caption and styles field red */
  error?: string;
  /** Show required asterisk next to label */
  required?: boolean;
  /** Lucide icon rendered inside the field (left) */
  iconLeft?: LucideIcon;
  /** Lucide icon rendered inside the field (right) */
  iconRight?: LucideIcon;
  /** Full-width mode */
  fullWidth?: boolean;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      hint,
      caption,
      error,
      required,
      iconLeft: IconLeft,
      iconRight: IconRight,
      fullWidth = false,
      disabled,
      id,
      className = '',
      ...rest
    },
    ref
  ) => {
    const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
    const captionId = inputId ? `${inputId}-caption` : undefined;
    const describedBy = (error || caption) ? captionId : undefined;

    const hasError = Boolean(error);

    const borderColor = hasError
      ? 'var(--color-utility-error-main)'
      : 'var(--color-utility-stroke-primary)';

    const focusBorderColor = hasError
      ? 'var(--color-utility-error-main)'
      : 'var(--color-interactive-default-active)';

    return (
      <div className={[
        'flex flex-col gap-(--gap-sm)',
        fullWidth ? 'w-full' : 'w-[400px]',
        className,
      ].filter(Boolean).join(' ')}>
        {/* Header: label + required + hint */}
        {(label || hint) && (
          <div className="flex items-baseline justify-between">
            {label && (
              <label
                htmlFor={inputId}
                className="flex items-baseline gap-0 text-xs font-medium leading-6"
                style={{ color: 'var(--color-type-black-primary)' }}
              >
                {label}
                {required && (
                  <span style={{ color: 'var(--color-type-black-primary)' }}>*</span>
                )}
              </label>
            )}
            {hint && (
              <span
                className="text-xs leading-4"
                style={{ color: 'var(--color-type-black-secondary)' }}
              >
                {hint}
              </span>
            )}
          </div>
        )}

        {/* TextField */}
        <div
          className="relative flex items-center h-10 rounded-(--radius-xs) transition-colors duration-200"
          style={{
            backgroundColor: disabled ? 'var(--color-surface-base-plus-1)' : 'var(--color-surface-base)',
            border: `1px solid ${borderColor}`,
          }}
        >
          {IconLeft && (
            <span className="absolute left-(--gap-lg) pointer-events-none" aria-hidden="true">
              <IconLeft size={16} style={{ color: 'var(--color-type-black-secondary)' }} />
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            required={required}
            aria-invalid={hasError}
            aria-describedby={describedBy}
            className={[
              'w-full h-full bg-transparent',
              'px-(--gap-lg) py-(--gap-md)',
              'text-xs leading-4',
              'placeholder:opacity-70',
              'focus:outline-none',
              'disabled:cursor-not-allowed disabled:opacity-50',
              IconLeft ? 'pl-[calc(var(--gap-lg)+16px+var(--gap-sm))]' : '',
              IconRight ? 'pr-[calc(var(--gap-lg)+16px+var(--gap-sm))]' : '',
            ].filter(Boolean).join(' ')}
            style={{
              color: 'var(--color-type-black-primary)',
            }}
            onFocus={(e) => {
              const wrapper = e.currentTarget.parentElement;
              if (wrapper) wrapper.style.borderColor = focusBorderColor;
              rest.onFocus?.(e);
            }}
            onBlur={(e) => {
              const wrapper = e.currentTarget.parentElement;
              if (wrapper) wrapper.style.borderColor = borderColor;
              rest.onBlur?.(e);
            }}
            {...rest}
          />

          {IconRight && (
            <span className="absolute right-(--gap-lg) pointer-events-none" aria-hidden="true">
              <IconRight size={16} style={{ color: 'var(--color-type-black-secondary)' }} />
            </span>
          )}
        </div>

        {/* Caption / Error */}
        {(error || caption) && (
          <p
            id={captionId}
            className="text-xs leading-4"
            style={{
              color: hasError ? 'var(--color-utility-error-main)' : 'var(--color-type-black-secondary)',
            }}
            role={hasError ? 'alert' : undefined}
          >
            {error ?? caption}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
