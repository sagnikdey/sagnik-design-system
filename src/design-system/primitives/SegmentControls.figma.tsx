import figma from '@figma/code-connect'
import { AlignLeft, AlignCenter, AlignRight } from 'lucide-react'
import { SegmentControls } from '../components/SegmentControls'

/** segmentedControls__text */
figma.connect(
  SegmentControls,
  'https://www.figma.com/design/wnAzB29oHgmOCrDzRAoR1W/Shipwright-Deign-System?node-id=971-4827',
  {
    imports: ['import { SegmentControls } from "@/design-system"'],
    props: {},
    example: () => (
      <SegmentControls
        variant="text"
        defaultValue="first"
        options={[
          { value: 'first', label: 'First' },
          { value: 'second', label: 'Second' },
          { value: 'third', label: 'Third' },
        ]}
      />
    ),
  },
)

/** segmentedControls__icon */
figma.connect(
  SegmentControls,
  'https://www.figma.com/design/wnAzB29oHgmOCrDzRAoR1W/Shipwright-Deign-System?node-id=1156-7130',
  {
    imports: ['import { SegmentControls } from "@/design-system"'],
    props: {},
    example: () => (
      <SegmentControls
        variant="icon"
        defaultValue="left"
        aria-label="Text alignment"
        options={[
          { value: 'left', icon: AlignLeft },
          { value: 'center', icon: AlignCenter },
          { value: 'right', icon: AlignRight },
        ]}
      />
    ),
  },
)
