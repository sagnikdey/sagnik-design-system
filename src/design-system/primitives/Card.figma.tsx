import figma from '@figma/code-connect'
import { CircleStop } from 'lucide-react'
import {
  Card,
  CardHeader,
  CardImage,
  CardBody,
  CardActions,
} from '../components/Card'
import { Button } from '../components/Button'

/**
 * Card — Header × Image × Body × Buttons boolean sections
 * Figma node: 4613:19963
 */
figma.connect(
  Card,
  'https://www.figma.com/design/wnAzB29oHgmOCrDzRAoR1W/Shipwright-Deign-System?node-id=4613-19963',
  {
    imports: [
      'import { Card, CardHeader, CardImage, CardBody, CardActions, Button } from "@/design-system"',
      'import { CircleStop } from "lucide-react"',
    ],
    props: {
      showHeader: figma.boolean('👀 Header'),
      showImage: figma.boolean('👀 Image'),
      showBody: figma.boolean('👀 Body'),
      showButtons: figma.boolean('👀 Buttons'),
    },
    example: ({ showHeader, showImage, showBody, showButtons }) => (
      <Card
        showHeader={showHeader}
        showImage={showImage}
        showBody={showBody}
        showButtons={showButtons}
      >
        <CardHeader
          title="Primary Text"
          subtitle="Secondary text"
          showSubtitle
          showLeadingAction
          leadingAction="avatar"
          showTrailingIcon
          trailingIcon={CircleStop}
        />
        <CardImage alt="Card image" />
        <CardBody
          variant="text-trailing"
          title="Title"
          subtitle="Subtitle"
          showSubtitle
          trailingLabel="00"
          showTrailingLabel
          showTrailingIcon
          trailingIcon={CircleStop}
        />
        <CardActions direction="vertical">
          <Button fullWidth>Button</Button>
          <Button variant="outline" fullWidth>Button</Button>
        </CardActions>
      </Card>
    ),
  },
)
