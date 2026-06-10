import figma from '@figma/code-connect'
import { Input } from '../components/Input'

/**
 * Input — single component (no variants)
 * Figma node: 4111:11489
 */
figma.connect(
  Input,
  'https://www.figma.com/design/wnAzB29oHgmOCrDzRAoR1W/Shipwright-Deign-System?node-id=4111-11489',
  {
    imports: ['import { Input } from "@/design-system"'],
    props: {},
    example: () => (
      <Input
        label="Label"
        hint="Optional Hint"
        placeholder="giorgio@armani.com"
        caption="Caption"
        required
      />
    ),
  },
)
