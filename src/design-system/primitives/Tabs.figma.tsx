import figma from '@figma/code-connect'
import { Home } from 'lucide-react'
import { Tabs, TabsList, TabsTrigger } from '../components/Tabs'

/**
 * Tab — .tab component set (4224:11801) via Tab wrapper (4224:11835)
 */
figma.connect(
  TabsTrigger,
  'https://www.figma.com/design/wnAzB29oHgmOCrDzRAoR1W/Shipwright-Deign-System?node-id=4224-11835',
  {
    imports: ['import { Tabs, TabsList, TabsTrigger } from "@/design-system"'],
    props: {
      label: figma.string('✏️ Text'),
      showIcon: figma.boolean('👀 Icon'),
      showTopLine: figma.boolean('👀 Top Line'),
      showBottomLine: figma.boolean('👀 Bottom Line'),
      disabled: figma.enum('State', {
        Disabled: true,
      }),
    },
    example: ({ label, showIcon, showTopLine, showBottomLine, disabled }) => (
      <Tabs defaultValue="tab">
        <TabsList>
          <TabsTrigger
            value="tab"
            label={label}
            icon={Home}
            showIcon={showIcon}
            showTopLine={showTopLine}
            showBottomLine={showBottomLine}
            disabled={disabled}
          />
        </TabsList>
      </Tabs>
    ),
  },
)
