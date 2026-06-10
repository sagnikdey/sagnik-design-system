'use client';

import React, { useId } from 'react';

/**
 * Radio — mirrors Figma component set exactly:
 *   State: Unchecked | Checked | Unchecked Disabled | Checked Disabled
 *   Label: Yes | No
 *   Label Direction: Right → | Left ← | -
 *
 * Figma: 24×24 circle, knob 12×12, gap Gap/sm
 *
 * @example
 * <Radio name="plan" label="Basic" value="basic" />
 * <Radio name="plan" label="Pro" value="pro" defaultChecked />
 * <Radio name="plan" label="Disabled" value="disabled" disabled />
 * <Radio name="plan" labelPosition="left" label="Left label" value="left" />
 * <Radio name="plan" value="solo" aria-label="Solo" />
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type LabelPosition = 'left' | 'right';

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Text label */
  label?: string;
  /** Position of label relative to radio control */
  labelPosition?: LabelPosition;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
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

    const controlStyle: React.CSSProperties = currentChecked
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
          type="radio"
          checked={controlled ? checked : undefined}
          defaultChecked={!controlled ? defaultChecked : undefined}
          disabled={disabled}
          onChange={handleChange}
          className="sr-only peer"
          {...rest}
        />

        <span
          className="relative w-6 h-6 rounded-full shrink-0 flex items-center justify-center transition-colors duration-200"
          style={controlStyle}
          aria-hidden="true"
        >
          {currentChecked && (
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: 'var(--color-surface-base)' }}
            />
          )}
        </span>

        {labelPosition === 'right' && labelEl}
      </label>
    );
  }
);

Radio.displayName = 'Radio';
