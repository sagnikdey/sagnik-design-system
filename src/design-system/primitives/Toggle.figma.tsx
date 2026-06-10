import figma from '@figma/code-connect'
import { Toggle } from '../components/Toggle'

/**
 * Toggle — State × Selected × Label Direction
 * Figma node: 4000:13110
 */
figma.connect(
  Toggle,
  'https://www.figma.com/design/wnAzB29oHgmOCrDzRAoR1W/Shipwright-Deign-System?node-id=4000-13110',
  {
    imports: ['import { Toggle } from "@/design-system"'],
    props: {
      checked: figma.enum('Selected', {
        Yes: true,
        No: false,
      }),
      disabled: figma.enum('State', {
        Disabled: true,
      }),
      label: figma.enum('Label Direction', {
        'Right →': 'Label',
        'Left ←': 'Label',
        '-': undefined,
      }),
      labelPosition: figma.enum('Label Direction', {
        'Right →': 'right',
        'Left ←': 'left',
      }),
    },
    example: ({ checked, disabled, label, labelPosition }) => (
      <Toggle
        checked={checked}
        disabled={disabled}
        label={label}
        labelPosition={labelPosition}
      />
    ),
  },
)
