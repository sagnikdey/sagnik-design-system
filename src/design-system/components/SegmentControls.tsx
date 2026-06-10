'use client';

import React, { useId, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { LayoutGroup, motion } from 'motion/react';

/**
 * SegmentControls — mirrors Figma components:
 *   segmentedControls__text (971:4827)
 *   segmentedControls__icon (1156:7130)
 *
 * Container: 40px height, Color/Surface/Base, Radius/xxl, padding Gap/xs, gap Gap/sm
 * Selected tab: Color/Interactive/Default/Active pill (per-tab fill)
 * Text inactive: Color/Type/Black/Secondary · Icon inactive: Color/Type/Black/Primary
 *
 * @example
 * <SegmentControls
 *   options={[
 *     { value: 'first', label: 'First' },
 *     { value: 'second', label: 'Second' },
 *     { value: 'third', label: 'Third' },
 *   ]}
 * />
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type SegmentControlsVariant = 'text' | 'icon';

export interface SegmentOption {
  value: string;
  label?: string;
  icon?: LucideIcon;
  disabled?: boolean;
}

export interface SegmentControlsProps {
  options: SegmentOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  variant?: SegmentControlsVariant;
  className?: string;
  'aria-label'?: string;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function SegmentControls({
  options,
  value,
  defaultValue,
  onChange,
  variant = 'text',
  className = '',
  'aria-label': ariaLabel = 'Segment controls',
}: SegmentControlsProps) {
  const groupId = useId();

  const [internalValue, setInternalValue] = useState(
    defaultValue ?? options.find((o) => !o.disabled)?.value ?? options[0]?.value ?? ''
  );
  const controlled = value !== undefined;
  const currentValue = controlled ? value : internalValue;

  const select = (next: string) => {
    if (!controlled) setInternalValue(next);
    onChange?.(next);
  };

  const isIcon = variant === 'icon';

  return (
    <LayoutGroup id={groupId}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={[
          'inline-flex items-center',
          'h-10 p-(--gap-xs) gap-(--gap-sm)',
          'rounded-(--radius-xxl)',
          className,
        ].filter(Boolean).join(' ')}
        style={{ backgroundColor: 'var(--color-surface-base)' }}
      >
        {options.map((option) => {
          const isSelected = option.value === currentValue;
          const tabId = `${groupId}-${option.value}`;

          const textColor = isSelected
            ? 'var(--color-surface-base)'
            : isIcon
              ? 'var(--color-type-black-primary)'
              : 'var(--color-type-black-secondary)';

          const Icon = option.icon;

          return (
            <button
              key={option.value}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${tabId}-panel`}
              disabled={option.disabled}
              onClick={() => select(option.value)}
              className={[
                'relative inline-flex items-center justify-center shrink-0',
                'h-8 rounded-(--radius-xxl)',
                'text-xs font-bold leading-4',
                'transition-colors duration-200',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                'focus-visible:ring-(--color-interactive-default-focused)',
                isIcon
                  ? 'px-(--gap-xl) py-(--gap-xs)'
                  : 'px-(--gap-xl) py-(--gap-sm)',
                option.disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
              ].filter(Boolean).join(' ')}
            >
              {isSelected ? (
                <motion.span
                  layoutId={`${groupId}-segment-pill`}
                  className="absolute inset-0 rounded-(--radius-xxl)"
                  style={{ backgroundColor: 'var(--color-interactive-default-active)' }}
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              ) : null}

              <span className="relative z-10" style={{ color: textColor }}>
                {isIcon && Icon ? (
                  <Icon size={24} strokeWidth={2} color={textColor} aria-hidden="true" />
                ) : (
                  option.label ?? option.value
                )}
              </span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
