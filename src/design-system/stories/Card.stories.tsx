import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ImageIcon, MoreHorizontal } from 'lucide-react';

import {
  Button,
  Card,
  CardActions,
  CardBody,
  CardHeader,
  CardImage,
} from '@/design-system';

const meta = {
  title: 'Design System/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-[360px]">
      <CardHeader
        title="Primary Text"
        subtitle="Secondary text"
        trailingIcon={MoreHorizontal}
      />
      <CardImage
        showIcon
        icon={ImageIcon}
        showTag
        tagLabel="New Feature"
      />
      <CardBody
        title="Title"
        subtitle="Subtitle"
        variant="text-trailing"
        trailingLabel="00"
      />
      <CardActions direction="vertical">
        <Button fullWidth>Button</Button>
        <Button variant="outline" fullWidth>
          Button
        </Button>
      </CardActions>
    </Card>
  ),
};

export const HeaderOnly: Story = {
  render: () => (
    <Card className="w-[360px]" showImage={false} showBody={false} showButtons={false}>
      <CardHeader
        title="Card title"
        subtitle="Supporting text"
        trailingIcon={MoreHorizontal}
      />
    </Card>
  ),
};

export const HorizontalActions: Story = {
  render: () => (
    <Card className="w-[360px]" showHeader={false} showImage={false}>
      <CardBody title="Quick actions" subtitle="Choose an option" variant="text-only" />
      <CardActions direction="horizontal">
        <Button variant="outline">Cancel</Button>
        <Button>Confirm</Button>
      </CardActions>
    </Card>
  ),
};
