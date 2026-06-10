'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import type { LucideIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

/**
 * Tabs — mirrors Figma .tab component set (4224:11801) + Tab wrapper (4224:11835)
 *
 * Tab structure: top line · icon · label · bottom line (Gap/xs vertical)
 * States: Default | Active | Disabled
 *
 * @example
 * <Tabs defaultValue="account">
 *   <TabsList>
 *     <TabsTrigger value="account" label="Account" icon={Home} />
 *     <TabsTrigger value="password" label="Password" icon={Lock} />
 *   </TabsList>
 *   <TabsPanel value="account">Account settings</TabsPanel>
 *   <TabsPanel value="password">Password settings</TabsPanel>
 * </Tabs>
 */

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

interface TabsContextValue {
  value: string;
  setValue: (value: string) => void;
  groupId: string;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const ctx = useContext(TabsContext);
  if (!ctx) throw new Error('Tabs components must be used within <Tabs>');
  return ctx;
}

// ---------------------------------------------------------------------------
// Tabs (root)
// ---------------------------------------------------------------------------

export interface TabsProps {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  children: React.ReactNode;
  className?: string;
}

export function Tabs({
  value,
  defaultValue = '',
  onChange,
  children,
  className = '',
}: TabsProps) {
  const groupId = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const controlled = value !== undefined;
  const currentValue = controlled ? value : internalValue;

  const setValue = useCallback(
    (next: string) => {
      if (!controlled) setInternalValue(next);
      onChange?.(next);
    },
    [controlled, onChange]
  );

  return (
    <TabsContext.Provider value={{ value: currentValue, setValue, groupId }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// TabsList
// ---------------------------------------------------------------------------

export interface TabsListProps {
  children: React.ReactNode;
  className?: string;
  'aria-label'?: string;
}

export function TabsList({
  children,
  className = '',
  'aria-label': ariaLabel = 'Tabs',
}: TabsListProps) {
  const { value } = useTabsContext();
  const listRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  const updateIndicator = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const tabs = list.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    const selected = list.querySelector<HTMLButtonElement>('[role="tab"][aria-selected="true"]');
    const el = selected ?? tabs[0];
    if (!el) return;
    setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
  }, []);

  useEffect(() => {
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator, value, children]);

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={ariaLabel}
      className={[
        'relative inline-flex items-end gap-(--gap-sm)',
        'border-b border-(--color-utility-stroke-tertiary)',
        className,
      ].filter(Boolean).join(' ')}
    >
      {children}

      <motion.div
        className="absolute bottom-0 h-px pointer-events-none"
        style={{ backgroundColor: 'var(--color-interactive-default-active)' }}
        initial={false}
        animate={{ left: indicator.left, width: indicator.width }}
        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// TabsTrigger
// ---------------------------------------------------------------------------

export interface TabsTriggerProps {
  value: string;
  label: string;
  icon?: LucideIcon;
  disabled?: boolean;
  showIcon?: boolean;
  showTopLine?: boolean;
  showBottomLine?: boolean;
  className?: string;
}

export const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  (
    {
      value,
      label,
      icon: Icon,
      disabled = false,
      showIcon = true,
      showTopLine = false,
      showBottomLine = false,
      className = '',
    },
    ref
  ) => {
    const { value: selected, setValue, groupId } = useTabsContext();
    const isSelected = value === selected;

    const color = disabled
      ? 'var(--color-interactive-default-disabled)'
      : isSelected
        ? 'var(--color-interactive-default-active)'
        : 'var(--color-type-black-primary)';

    const tabId = `${groupId}-tab-${value}`;
    const panelId = `${groupId}-panel-${value}`;

    return (
      <button
        ref={ref}
        id={tabId}
        type="button"
        role="tab"
        aria-selected={isSelected}
        aria-controls={panelId}
        disabled={disabled}
        onClick={() => setValue(value)}
        className={[
          'inline-flex flex-col items-center gap-(--gap-xs)',
          'px-(--gap-sm) pb-(--gap-xs)',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
          'focus-visible:ring-(--color-interactive-default-focused)',
          disabled ? 'cursor-not-allowed' : 'cursor-pointer',
          className,
        ].filter(Boolean).join(' ')}
      >
        {showTopLine && (
          <motion.span
            className="h-px w-full"
            animate={{ backgroundColor: color }}
            transition={{ duration: 0.2 }}
          />
        )}

        {showIcon && Icon && (
          <motion.span
            className="flex items-center justify-center"
            animate={{ color }}
            transition={{ duration: 0.2 }}
          >
            <Icon size={16} strokeWidth={2} color={color} aria-hidden="true" />
          </motion.span>
        )}

        <motion.span
          className="text-xs font-medium leading-6 whitespace-nowrap"
          animate={{ color }}
          transition={{ duration: 0.2 }}
        >
          {label}
        </motion.span>

        {showBottomLine && (
          <motion.span
            className="h-px w-full"
            animate={{ backgroundColor: color }}
            transition={{ duration: 0.2 }}
          />
        )}
      </button>
    );
  }
);

TabsTrigger.displayName = 'TabsTrigger';

// ---------------------------------------------------------------------------
// TabsPanel
// ---------------------------------------------------------------------------

export interface TabsPanelProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

export function TabsPanel({ value, children, className = '' }: TabsPanelProps) {
  const { value: selected, groupId } = useTabsContext();
  const isSelected = value === selected;
  const tabId = `${groupId}-tab-${value}`;
  const panelId = `${groupId}-panel-${value}`;

  return (
    <AnimatePresence mode="wait">
      {isSelected && (
        <motion.div
          key={value}
          id={panelId}
          role="tabpanel"
          aria-labelledby={tabId}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className={['pt-(--gap-lg)', className].filter(Boolean).join(' ')}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
