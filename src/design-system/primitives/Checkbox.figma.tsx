import figma from '@figma/code-connect'
import { Checkbox } from '../components/Checkbox'

/**
 * Checkbox — State × Label × Label Direction
 * Figma node: 4000:12589
 */
figma.connect(
  Checkbox,
  'https://www.figma.com/design/wnAzB29oHgmOCrDzRAoR1W/Shipwright-Deign-System?node-id=4000-12589',
  {
    imports: ['import { Checkbox } from "@/design-system"'],
    props: {
      checked: figma.enum('State', {
        Checked: true,
        'Checked Disabled': true,
        Unchecked: false,
        'Unchecked Disabled': false,
      }),
      disabled: figma.enum('State', {
        'Checked Disabled': true,
        'Unchecked Disabled': true,
      }),
      label: figma.enum('Label', {
        Yes: 'Label',
        No: undefined,
      }),
      labelPosition: figma.enum('Label Direction', {
        'Right →': 'right',
        'Left ←': 'left',
      }),
    },
    example: ({ checked, disabled, label, labelPosition }) => (
      <Checkbox
        checked={checked}
        disabled={disabled}
        label={label}
        labelPosition={labelPosition}
      />
    ),
  },
)
