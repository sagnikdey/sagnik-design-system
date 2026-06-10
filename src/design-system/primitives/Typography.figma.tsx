import figma from '@figma/code-connect'
import { Typography } from '../components/Typography'

/**
 * Typography — Figma typescale (4092:12768)
 */
figma.connect(
  Typography,
  'https://www.figma.com/design/wnAzB29oHgmOCrDzRAoR1W/Shipwright-Deign-System?node-id=4092-12768',
  {
    imports: ['import { Typography } from "@/design-system"'],
    props: {},
    example: () => (
      <Typography variant="h1">Heading 1</Typography>
    ),
  },
)
