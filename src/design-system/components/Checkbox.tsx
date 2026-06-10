'use client';

import React, { useId } from 'react';
import { Check } from 'lucide-react';

/**
 * Checkbox — mirrors Figma component set exactly:
 *   State: Checked | Unchecked | Checked Disabled | Unchecked Disabled
 *   Label: Yes | No
 *   Label Direction: Right → | Left ← | -
 *
 * Figma: 24×24 box, cornerRadius 4px, padding Gap/xs, icon 16×16
 *
 * @example
 * <Checkbox label="Accept terms" />
 * <Checkbox label="Remember me" checked />
 * <Checkbox label="Disabled" disabled />
 * <Checkbox labelPosition="left" label="Left label" />
 * <Checkbox /> // no label
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type LabelPosition = 'left' | 'right';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Text label */
  label?: string;
  /** Position of label relative to checkbox box */
  labelPosition?: LabelPosition;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      labelPosition = 'right',
      checked,
      defaultChecked,
      disabled,
      className = '',
      id: idProp,
      ...rest
    },
    ref
  ) => {
    const generatedId = useId();
    const id = idProp ?? generatedId;

    const [isChecked, setIsChecked] = React.useState(defaultChecked ?? false);
    const controlled = checked !== undefined;
    const currentChecked = controlled ? checked : isChecked;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!controlled) setIsChecked(e.target.checked);
      rest.onChange?.(e);
    };

    const labelColor = disabled
      ? 'var(--color-type-black-disabled)'
      : 'var(--color-type-black-primary)';

    const boxClasses = [
      'relative w-6 h-6 rounded-[4px] shrink-0',
      'flex items-center justify-center',
      'transition-colors duration-200',
    ].join(' ');

    const boxStyle: React.CSSProperties = currentChecked
      ? {
          backgroundColor: disabled
            ? 'var(--color-interactive-default-disabled)'
            : 'var(--color-interactive-default-active)',
        }
      : {
          backgroundColor: 'var(--color-surface-base)',
          border: '1px solid var(--color-utility-stroke-primary)',
        };

    const labelEl = label ? (
      <span
        className="text-sm leading-6 select-none"
        style={{ color: labelColor }}
      >
        {label}
      </span>
    ) : null;

    return (
      <label
        htmlFor={id}
        className={[
          'inline-flex items-center gap-(--gap-sm)',
          disabled ? 'cursor-not-allowed' : 'cursor-pointer',
          className,
        ].filter(Boolean).join(' ')}
      >
        {labelPosition === 'left' && labelEl}

        <input
          ref={ref}
          id={id}
          type="checkbox"
          checked={controlled ? checked : undefined}
          defaultChecked={!controlled ? defaultChecked : undefined}
          disabled={disabled}
          onChange={handleChange}
          className="sr-only peer"
          {...rest}
        />

        <span className={boxClasses} style={boxStyle} aria-hidden="true">
          {currentChecked && (
            <Check
              size={16}
              strokeWidth={3}
              color="var(--color-surface-base)"
            />
          )}
        </span>

        {labelPosition === 'right' && labelEl}
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';
