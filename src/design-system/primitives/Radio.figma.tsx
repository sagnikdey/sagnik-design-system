import figma from '@figma/code-connect'
import { Radio } from '../components/Radio'

/**
 * Radio — State × Label × Label Direction
 * Figma node: 4000:14422
 */
figma.connect(
  Radio,
  'https://www.figma.com/design/wnAzB29oHgmOCrDzRAoR1W/Shipwright-Deign-System?node-id=4000-14422',
  {
    imports: ['import { Radio } from "@/design-system"'],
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
      <Radio
        name="radio"
        value="option"
        checked={checked}
        disabled={disabled}
        label={label}
        labelPosition={labelPosition}
      />
    ),
  },
)
