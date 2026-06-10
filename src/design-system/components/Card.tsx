'use client';

import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { Icon } from './Icon';
import { Avatar } from './Avatar';

/**
 * Card — mirrors Figma component exactly (node 4613:19963):
 *   👀 Header / Image / Body / Buttons — boolean section toggles
 *
 * Compose with CardHeader, CardImage, CardBody, CardActions.
 *
 * @example
 * <Card>
 *   <CardHeader title="Primary Text" subtitle="Secondary text" trailingIcon={MoreHorizontal} />
 *   <CardImage alt="Cover" />
 *   <CardBody title="Title" subtitle="Subtitle" variant="text-trailing" trailingLabel="00" />
 *   <CardActions direction="vertical">
 *     <Button fullWidth>Button</Button>
 *     <Button variant="outline" fullWidth>Button</Button>
 *   </CardActions>
 * </Card>
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type CardLeadingAction = 'avatar' | 'icon' | 'image';

export type CardBodyVariant = 'text-only' | 'text-trailing';

export type CardActionsDirection = 'vertical' | 'horizontal';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Show header section — maps to 👀 Header */
  showHeader?: boolean;
  /** Show image section — maps to 👀 Image */
  showImage?: boolean;
  /** Show body section — maps to 👀 Body */
  showBody?: boolean;
  /** Show action/buttons section — maps to 👀 Buttons */
  showButtons?: boolean;
}

export interface CardHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** ✏️ Primary text */
  title?: React.ReactNode;
  /** ✏️ Secondary Text */
  subtitle?: React.ReactNode;
  /** 👀 Secondary Text */
  showSubtitle?: boolean;
  /** 👀 Leading Action */
  showLeadingAction?: boolean;
  /** Leading action type — Avatar | Icon | Image */
  leadingAction?: CardLeadingAction;
  /** Avatar image source when leadingAction="avatar" */
  leadingAvatarSrc?: string;
  /** Icon when leadingAction="icon" */
  leadingIcon?: LucideIcon;
  /** Image source when leadingAction="image" */
  leadingImageSrc?: string;
  /** 👀 Trailing Icon */
  showTrailingIcon?: boolean;
  /** Trailing icon button */
  trailingIcon?: LucideIcon;
  onTrailingIconClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export interface CardImageProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  /** 👀 Tag */
  showTag?: boolean;
  /** Tag label text */
  tagLabel?: string;
  /** 👀 Icon — centered overlay icon on placeholder */
  showIcon?: boolean;
  icon?: LucideIcon;
}

export interface CardBodyProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Type variant */
  variant?: CardBodyVariant;
  /** ✏️ Title */
  title?: React.ReactNode;
  /** 👀 Title */
  showTitle?: boolean;
  /** ✏️ Subtitle */
  subtitle?: React.ReactNode;
  /** 👀 Subtitle */
  showSubtitle?: boolean;
  /** ✏️ Paragraph */
  paragraph?: React.ReactNode;
  /** 👀 Paragraph */
  showParagraph?: boolean;
  /** 👀 Trailing Content */
  showTrailingContent?: boolean;
  /** ✏️ Label — trailing meta label */
  trailingLabel?: React.ReactNode;
  /** 👀 Label */
  showTrailingLabel?: boolean;
  /** 👀 Trailing Icon */
  showTrailingIcon?: boolean;
  trailingIcon?: LucideIcon;
  onTrailingIconClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export interface CardActionsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Direction: Vertical | Horizontal */
  direction?: CardActionsDirection;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function CardIconButton({
  icon,
  onClick,
  'aria-label': ariaLabel,
}: {
  icon: LucideIcon;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  'aria-label'?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className="w-12 h-12 rounded-full shrink-0 flex items-center justify-center"
      style={{ backgroundColor: 'var(--color-grey-light)' }}
    >
      <Icon icon={icon} size="xl" color="primary" />
    </button>
  );
}

// ---------------------------------------------------------------------------
// Card
// ---------------------------------------------------------------------------

export function Card({
  showHeader = true,
  showImage = true,
  showBody = true,
  showButtons = true,
  children,
  className = '',
  ...rest
}: CardProps) {
  const childArray = React.Children.toArray(children);

  const sections = {
    header: childArray.filter(
      (child) => React.isValidElement(child) && child.type === CardHeader
    ),
    image: childArray.filter(
      (child) => React.isValidElement(child) && child.type === CardImage
    ),
    body: childArray.filter(
      (child) => React.isValidElement(child) && child.type === CardBody
    ),
    actions: childArray.filter(
      (child) => React.isValidElement(child) && child.type === CardActions
    ),
    other: childArray.filter(
      (child) =>
        !React.isValidElement(child) ||
        (child.type !== CardHeader &&
          child.type !== CardImage &&
          child.type !== CardBody &&
          child.type !== CardActions)
    ),
  };

  return (
    <div
      className={[
        'flex flex-col gap-(--gap-lg) p-(--gap-lg) rounded-(--radius-sm) overflow-hidden',
        className,
      ].filter(Boolean).join(' ')}
      style={{ backgroundColor: 'var(--color-surface-base)' }}
      {...rest}
    >
      {showHeader && sections.header}
      {showImage && sections.image}
      {showBody && sections.body}
      {showButtons && sections.actions}
      {sections.other}
    </div>
  );
}

// ---------------------------------------------------------------------------
// CardHeader — .cardHeader (4605:20691)
// ---------------------------------------------------------------------------

export function CardHeader({
  title = 'Primary Text',
  subtitle = 'Secondary text',
  showSubtitle = true,
  showLeadingAction = true,
  leadingAction = 'avatar',
  leadingAvatarSrc,
  leadingIcon,
  leadingImageSrc,
  showTrailingIcon = true,
  trailingIcon,
  onTrailingIconClick,
  className = '',
  ...rest
}: CardHeaderProps) {
  const leadingEl = showLeadingAction ? (
    leadingAction === 'avatar' ? (
      <Avatar
        type="image"
        size="lg"
        src={leadingAvatarSrc}
        alt=""
      />
    ) : leadingAction === 'image' ? (
      <div
        className="w-12 h-12 rounded-(--radius-sm) overflow-hidden shrink-0"
        style={{ backgroundColor: 'var(--color-grey-light)' }}
      >
        {leadingImageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={leadingImageSrc} alt="" className="w-full h-full object-cover" />
        ) : null}
      </div>
    ) : leadingIcon ? (
      <CardIconButton icon={leadingIcon} aria-label="Leading action" />
    ) : (
      <div
        className="w-12 h-12 rounded-full shrink-0"
        style={{ backgroundColor: 'var(--color-grey-light)' }}
      />
    )
  ) : null;

  return (
    <div
      className={['flex items-center gap-(--gap-lg) w-full', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className="flex items-center gap-(--gap-sm) flex-1 min-w-0">
        {leadingEl}
        <div className="flex flex-col gap-(--gap-sm) flex-1 min-w-0">
          <p
            className="text-base font-semibold leading-6 truncate"
            style={{ color: 'var(--color-type-black-primary)' }}
          >
            {title}
          </p>
          {showSubtitle && subtitle ? (
            <p
              className="text-sm leading-4 truncate"
              style={{ color: 'var(--color-type-black-secondary)' }}
            >
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
      {showTrailingIcon && trailingIcon ? (
        <CardIconButton
          icon={trailingIcon}
          onClick={onTrailingIconClick}
          aria-label="More options"
        />
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// CardImage — .Image (4606:20749)
// ---------------------------------------------------------------------------

export function CardImage({
  src,
  alt = '',
  showTag = false,
  tagLabel = 'New Feature',
  showIcon = false,
  icon,
  className = '',
  ...rest
}: CardImageProps) {
  return (
    <div className={['relative w-full', className].filter(Boolean).join(' ')} {...rest}>
      <div
        className="w-full h-[200px] rounded-(--radius-sm) overflow-hidden"
        style={{ backgroundColor: 'var(--color-grey-light)' }}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} className="w-full h-full object-cover" />
        ) : showIcon && icon ? (
          <div className="w-full h-full flex items-center justify-center">
            <Icon icon={icon} size="xl" color="secondary" />
          </div>
        ) : null}
      </div>
      {showTag ? (
        <span
          className="absolute top-3 left-3 inline-flex items-center rounded-(--radius-xs) px-(--gap-sm) py-(--gap-sm) text-xs leading-4"
          style={{
            backgroundColor: 'var(--color-interactive-default-active)',
            color: 'var(--color-surface-base)',
          }}
        >
          {tagLabel}
        </span>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// CardBody — Type=Text Only | Text+Trailing (4649:18743)
// ---------------------------------------------------------------------------

export function CardBody({
  variant = 'text-trailing',
  title = 'Title',
  showTitle = true,
  subtitle = 'Subtitle',
  showSubtitle = true,
  paragraph = 'Paragraph',
  showParagraph = false,
  showTrailingContent = true,
  trailingLabel = '00',
  showTrailingLabel = true,
  showTrailingIcon = true,
  trailingIcon,
  onTrailingIconClick,
  className = '',
  ...rest
}: CardBodyProps) {
  const hasTrailing = variant === 'text-trailing' && showTrailingContent;

  return (
    <div
      className={[
        'flex items-start gap-(--gap-sm) w-full',
        className,
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      <div className="flex flex-col gap-(--gap-sm) flex-1 min-w-0">
        {showTitle && title ? (
          <p
            className="text-base font-semibold leading-6"
            style={{ color: 'var(--color-type-black-primary)' }}
          >
            {title}
          </p>
        ) : null}
        {showSubtitle && subtitle ? (
          <p
            className="text-base leading-6"
            style={{ color: 'var(--color-type-black-secondary)' }}
          >
            {subtitle}
          </p>
        ) : null}
        {showParagraph && paragraph ? (
          <p
            className="text-sm leading-4"
            style={{ color: 'var(--color-type-black-secondary)' }}
          >
            {paragraph}
          </p>
        ) : null}
      </div>
      {hasTrailing ? (
        <div className="flex items-center gap-(--gap-sm) shrink-0">
          {showTrailingLabel && trailingLabel ? (
            <span
              className="text-sm leading-4"
              style={{ color: 'var(--color-type-black-secondary)' }}
            >
              {trailingLabel}
            </span>
          ) : null}
          {showTrailingIcon && trailingIcon ? (
            <CardIconButton
              icon={trailingIcon}
              onClick={onTrailingIconClick}
              aria-label="Trailing action"
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// CardActions — Action Content (4571:20893), default ↓ Button x2 Vertical
// ---------------------------------------------------------------------------

export function CardActions({
  direction = 'vertical',
  children,
  className = '',
  ...rest
}: CardActionsProps) {
  return (
    <div
      className={[
        'flex w-full',
        direction === 'vertical'
          ? 'flex-col gap-(--gap-lg)'
          : 'flex-row flex-wrap gap-(--gap-lg)',
        className,
      ].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
}
