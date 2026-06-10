'use client';

import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { User } from 'lucide-react';
import { Icon } from './Icon';
import { Badge } from './Badge';

/**
 * Avatar — mirrors Figma Avatar/* component sets (4085:11824):
 *   Type: Image | Initials | Icon
 *   Size: xs (24) | sm (32) | md (40) | lg (48) | xl (56)
 *   👀 Status | 👀 Notification
 *
 * @example
 * <Avatar type="image" src="/photo.jpg" alt="Jane" size="lg" />
 * <Avatar type="initials" initials="H" size="md" showStatus />
 * <Avatar type="icon" icon={User} size="sm" showNotification notification="2" />
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type AvatarType = 'image' | 'initials' | 'icon';
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Type variant — Image | Initials | Icon */
  type?: AvatarType;
  /** Avatar/xs … Avatar/xl */
  size?: AvatarSize;
  /** Image source when type="image" */
  src?: string;
  alt?: string;
  /** ✏️ Initials Text */
  initials?: string;
  /** 🔄 Icon — defaults to User */
  icon?: LucideIcon;
  /** 👀 Status — online indicator */
  showStatus?: boolean;
  /** 👀 Notification — count badge */
  showNotification?: boolean;
  /** Notification badge label */
  notification?: React.ReactNode;
}

// ---------------------------------------------------------------------------
// Size maps — Figma pixel specs
// ---------------------------------------------------------------------------

const sizePx: Record<AvatarSize, number> = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 48,
  xl: 56,
};

const iconSize: Record<AvatarSize, 'xs' | 'sm' | 'md' | 'lg' | 'xl'> = {
  xs: 'xs',
  sm: 'sm',
  md: 'md',
  lg: 'xl',
  xl: 'xl',
};

const initialsStyle: Record<AvatarSize, React.CSSProperties> = {
  xs: { fontSize: 12, fontWeight: 500, lineHeight: '24px' },
  sm: { fontSize: 12, fontWeight: 500, lineHeight: '32px' },
  md: { fontSize: 21, fontWeight: 400, lineHeight: '40px' },
  lg: { fontSize: 21, fontWeight: 400, lineHeight: '48px' },
  xl: { fontSize: 28, fontWeight: 400, lineHeight: '56px' },
};

// Icon pixel sizes from Figma: 12 / 16 / 20 / 24 / 28
const iconPx: Record<AvatarSize, number> = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
};

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function Avatar({
  type = 'image',
  size = 'lg',
  src,
  alt = '',
  initials = 'H',
  icon: IconComponent = User,
  showStatus = false,
  showNotification = false,
  notification = '2',
  className = '',
  style,
  ...rest
}: AvatarProps) {
  const px = sizePx[size];

  const circleStyle: React.CSSProperties =
    type === 'image'
      ? { backgroundColor: 'var(--color-grey-light)' }
      : { backgroundColor: 'var(--color-brand-primary-main)' };

  const content =
    type === 'image' ? (
      src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : null
    ) : type === 'initials' ? (
      <span
        className="w-full h-full flex items-center justify-center select-none"
        style={{
          ...initialsStyle[size],
          color: 'var(--color-surface-base)',
        }}
      >
        {initials}
      </span>
    ) : (
      <Icon
        icon={IconComponent}
        size={iconSize[size]}
        color="inverse"
        style={{ width: iconPx[size], height: iconPx[size] }}
      />
    );

  return (
    <span
      className={['relative inline-flex shrink-0', className].filter(Boolean).join(' ')}
      style={{ width: px, height: px, ...style }}
      role="img"
      aria-label={alt || (type === 'initials' ? initials : undefined)}
      {...rest}
    >
      <span
        className="w-full h-full rounded-full overflow-hidden flex items-center justify-center"
        style={circleStyle}
      >
        {content}
      </span>

      {showStatus ? (
        <span
          className="absolute bottom-0 right-0 w-2 h-2 rounded-full"
          style={{ backgroundColor: 'var(--color-utility-success-main)' }}
          aria-hidden="true"
        />
      ) : null}

      {showNotification ? (
        <span className="absolute top-0 right-0 -translate-y-1/2 translate-x-0 min-w-4 h-4 flex items-center justify-center">
          <Badge sentiment="neutral" contrast="high" className="min-w-4 h-4 px-(--gap-xs) text-xs leading-4">
            {notification}
          </Badge>
        </span>
      ) : null}
    </span>
  );
}
