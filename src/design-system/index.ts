/**
 * Design System — Main Export
 *
 * Import components and tokens from this single entry point:
 *
 * @example
 * import { Button, Card, Badge, Input, Typography } from '@/design-system';
 * import { useTheme, ThemeProvider, ThemeSwitcher } from '@/design-system';
 * import { colors, gaps, radii, figmaVariables } from '@/design-system';
 */

// Components
export { Button }                                   from './components/Button';
export type { ButtonProps, ButtonVariant, ButtonSize } from './components/Button';

export {
  Card,
  CardHeader,
  CardImage,
  CardBody,
  CardActions,
} from './components/Card';
export type {
  CardProps,
  CardHeaderProps,
  CardImageProps,
  CardBodyProps,
  CardActionsProps,
  CardLeadingAction,
  CardBodyVariant,
  CardActionsDirection,
} from './components/Card';

export { Badge }                                    from './components/Badge';
export type { BadgeProps, BadgeSentiment, BadgeContrast } from './components/Badge';

export { Avatar }                                   from './components/Avatar';
export type { AvatarProps, AvatarType, AvatarSize } from './components/Avatar';

export { Checkbox }                                 from './components/Checkbox';
export type { CheckboxProps, LabelPosition }        from './components/Checkbox';

export { Radio }                                    from './components/Radio';
export type { RadioProps }                          from './components/Radio';

export { Toggle }                                   from './components/Toggle';
export type { ToggleProps }                         from './components/Toggle';

export { SegmentControls }                          from './components/SegmentControls';
export type {
  SegmentControlsProps,
  SegmentControlsVariant,
  SegmentOption,
} from './components/SegmentControls';

export { Tabs, TabsList, TabsTrigger, TabsPanel }   from './components/Tabs';
export type {
  TabsProps,
  TabsListProps,
  TabsTriggerProps,
  TabsPanelProps,
} from './components/Tabs';

export { Input }                                    from './components/Input';
export type { InputProps }                           from './components/Input';

export { Typography }                               from './components/Typography';
export type {
  TypographyProps,
  TypographyVariant,
  TypographyWeight,
  TypographyColor,
} from './components/Typography';

export { Icon } from './components/Icon'
export type { IconProps, IconSize, IconColor } from './components/Icon'

// Optional — lets you import icons from design system instead of lucide directly
export * from './components/icons'

// Theme
export { ThemeProvider, useTheme, ThemeSwitcher }   from './components/ThemeProvider';
export type { Theme, Mode }                         from './components/ThemeProvider';

// Token constants (for programmatic use)
export {
  colors,
  figmaVariables,
  figmaPathToCssVar,
  gaps,
  radii,
  buttonTokens,
  fontFamilies,
  typeStyles,
  applyTheme,
  themeAttribute,
  modeAttribute,
} from './tokens/tokens';

export type {
  ColorToken,
} from './tokens/tokens';
