import figma from '@figma/code-connect'
import { Avatar } from '../components/Avatar'

type AvatarConnectConfig = {
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  nodeId: string
}

const avatarSets: AvatarConnectConfig[] = [
  { size: 'xs', nodeId: '2320-12237' },
  { size: 'sm', nodeId: '2329-11415' },
  { size: 'md', nodeId: '2330-11266' },
  { size: 'lg', nodeId: '2330-11357' },
  { size: 'xl', nodeId: '2332-11436' },
]

for (const { size, nodeId } of avatarSets) {
  figma.connect(
    Avatar,
    `https://www.figma.com/design/wnAzB29oHgmOCrDzRAoR1W/Shipwright-Deign-System?node-id=${nodeId}`,
    {
      imports: ['import { Avatar } from "@/design-system"'],
      props: {
        type: figma.enum('Type', {
          Image: 'image',
          Initials: 'initials',
          Icon: 'icon',
        }),
        initials: figma.string('✏️ Initials Text'),
        showStatus: figma.boolean('👀 Status'),
        showNotification: figma.boolean('👀 Notification'),
      },
      example: ({ type, initials, showStatus, showNotification }) => (
        <Avatar
          size={size}
          type={type}
          initials={initials}
          showStatus={showStatus}
          showNotification={showNotification}
        />
      ),
    },
  )
}
