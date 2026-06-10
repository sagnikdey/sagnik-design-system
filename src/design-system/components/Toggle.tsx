'use client';

import React, { useId } from 'react';
import { motion } from 'motion/react';

/**
 * Toggle — mirrors Figma component set exactly:
 *   State: Default | Disabled
 *   Selected: Yes | No
 *   Label Direction: Right → | Left ← | -
 *
 * Figma: 48×24 track, Radius/md, padding 2px, knob 20×20, gap Gap/sm
 *
 * @example
 * <Toggle label="Notifications" />
 * <Toggle label="Dark mode" defaultChecked />
 * <Toggle label="Disabled" disabled />
 * <Toggle labelPosition="left" label="Left label" />
 * <Toggle aria-label="Solo toggle" />
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type LabelPosition = 'left' | 'right';

export interface ToggleProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Text label */
  label?: string;
  /** Position of label relative to switch */
  labelPosition?: LabelPosition;
}

const KNOB_TRAVEL = 24; // 48px track − 2×2px padding − 20px knob

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export const Toggle = React.forwardRef<HTMLInputElement, ToggleProps>(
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

    const trackStyle: React.CSSProperties = disabled
      ? { backgroundColor: 'var(--color-interactive-default-disabled)' }
      : currentChecked
        ? { backgroundColor: 'var(--color-interactive-default-active)' }
        : { backgroundColor: 'var(--color-grey-light)' };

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
          role="switch"
          checked={controlled ? checked : undefined}
          defaultChecked={!controlled ? defaultChecked : undefined}
          disabled={disabled}
          onChange={handleChange}
          className="sr-only peer"
          {...rest}
        />

        <span
          className="relative w-12 h-6 shrink-0 rounded-(--radius-md) p-0.5 transition-colors duration-200"
          style={trackStyle}
          aria-hidden="true"
        >
          <motion.span
            className="block w-5 h-5 rounded-full"
            style={{ backgroundColor: 'var(--color-surface-base)' }}
            initial={false}
            animate={{ x: currentChecked ? KNOB_TRAVEL : 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 35 }}
          />
        </span>

        {labelPosition === 'right' && labelEl}
      </label>
    );
  }
);

Toggle.displayName = 'Toggle';
