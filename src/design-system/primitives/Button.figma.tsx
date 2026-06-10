import figma from '@figma/code-connect'
import type { LucideIcon } from 'lucide-react'
import { Button } from '../components/Button'

/**
 * buttonStandard — Fill / Outline / Ghost, md (48px) size
 * Props: Type (variant), State, Label, Leading Icon, Trailing Icon
 */
figma.connect(
  Button,
  'https://www.figma.com/design/wnAzB29oHgmOCrDzRAoR1W/Shipwright-Deign-System?node-id=1142-7510',
  {
    imports: ['import { Button } from "@/design-system"'],
    props: {
      variant: figma.enum('Type', {
        Fill: 'fill',
        Outline: 'outline',
        Ghost: 'ghost',
      }),
      disabled: figma.enum('State', {
        Disabled: true,
      }),
      children: figma.string('✏️ Label'),
      iconLeft: figma.boolean('👀 Leading Icon', {
        true: figma.instance('🔄 Leading Icon'),
        false: undefined,
      }),
      iconRight: figma.boolean('👀 Trailing Icon', {
        true: figma.instance('🔄 Trailing Icon'),
        false: undefined,
      }),
    },
    example: ({ variant, disabled, children, iconLeft, iconRight }) => (
      <Button
        variant={variant}
        size="md"
        disabled={disabled}
        iconLeft={iconLeft}
        iconRight={iconRight}
      >
        {children}
      </Button>
    ),
  },
)

/**
 * buttonSmall — Fill / Outline / Ghost, sm (32px) size
 * Props: Type (variant), State, Label, Leading Icon, Trailing Icon
 */
figma.connect(
  Button,
  'https://www.figma.com/design/wnAzB29oHgmOCrDzRAoR1W/Shipwright-Deign-System?node-id=1937-10516',
  {
    imports: ['import { Button } from "@/design-system"'],
    props: {
      variant: figma.enum('Type', {
        Fill: 'fill',
        Outline: 'outline',
        Ghost: 'ghost',
      }),
      disabled: figma.enum('State', {
        Disabled: true,
      }),
      children: figma.string('✏️ Label'),
      iconLeft: figma.boolean('👀 Leading Icon', {
        true: figma.instance('🔄 Leading Icon'),
        false: undefined,
      }),
      iconRight: figma.boolean('👀 Trailing Icon', {
        true: figma.instance('🔄 Trailing Icon'),
        false: undefined,
      }),
    },
    example: ({ variant, disabled, children, iconLeft, iconRight }) => (
      <Button
        variant={variant}
        size="sm"
        disabled={disabled}
        iconLeft={iconLeft}
        iconRight={iconRight}
      >
        {children}
      </Button>
    ),
  },
)

/**
 * buttonIcon — icon-only, 48×48 square
 * Props: Type (variant), State, Icon (instance swap)
 */
figma.connect(
  Button,
  'https://www.figma.com/design/wnAzB29oHgmOCrDzRAoR1W/Shipwright-Deign-System?node-id=1143-5049',
  {
    imports: ['import { Button } from "@/design-system"'],
    props: {
      variant: figma.enum('Type', {
        Fill: 'fill',
        Outline: 'outline',
        Ghost: 'ghost',
      }),
      disabled: figma.enum('State', {
        Disabled: true,
      }),
      icon: figma.instance('🔄 Icon'),
    },
    example: ({ variant, disabled, icon }) => (
      <Button
        variant={variant}
        icon={icon as unknown as LucideIcon}
        disabled={disabled}
        aria-label="Action"
      />
    ),
  },
)

/**
 * buttonNumber — numeric/compact label, 48×48 square
 * Props: Type (variant), State, Label (numeric text)
 */
figma.connect(
  Button,
  'https://www.figma.com/design/wnAzB29oHgmOCrDzRAoR1W/Shipwright-Deign-System?node-id=1345-6858',
  {
    imports: ['import { Button } from "@/design-system"'],
    props: {
      variant: figma.enum('Type', {
        Fill: 'fill',
        Outline: 'outline',
        Ghost: 'ghost',
      }),
      disabled: figma.enum('State', {
        Disabled: true,
      }),
      number: figma.string('✏️ Label'),
    },
    example: ({ variant, disabled, number }) => (
      <Button variant={variant} number={number} disabled={disabled} />
    ),
  },
)
