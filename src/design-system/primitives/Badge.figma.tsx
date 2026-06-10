import figma from '@figma/code-connect'
import { Badge } from '../components/Badge'

/**
 * badge — sentiment × text × contrast
 * Figma node: 3506:11281
 */
figma.connect(
  Badge,
  'https://www.figma.com/design/wnAzB29oHgmOCrDzRAoR1W/Shipwright-Deign-System?node-id=3506-11281',
  {
    imports: ['import { Badge } from "@/design-system"'],
    props: {
      sentiment: figma.enum('sentiment', {
        neutral: 'neutral',
        positive: 'positive',
        Informative: 'informative',
        negative: 'negative',
        warning: 'warning',
      }),
      contrast: figma.enum('contrast', {
        Default: 'default',
        high: 'high',
        low: 'low',
      }),
      dot: figma.enum('text', {
        no: true,
        yes: undefined,
      }),
      children: figma.string('✏️ Text'),
    },
    example: ({ sentiment, contrast, dot, children }) => (
      <Badge sentiment={sentiment} contrast={contrast} dot={dot}>
        {children}
      </Badge>
    ),
  },
)
