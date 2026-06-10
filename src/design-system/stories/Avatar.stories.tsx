import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { User } from 'lucide-react';

import { Avatar } from '@/design-system';

const meta = {
  title: 'Design System/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    icon: { control: false },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Image: Story = {
  args: {
    type: 'image',
    size: 'lg',
    src: 'https://i.pravatar.cc/96?img=12',
    alt: 'Jane Doe',
  },
};

export const Initials: Story = {
  args: {
    type: 'initials',
    size: 'lg',
    initials: 'JD',
  },
};

export const Icon: Story = {
  args: {
    type: 'icon',
    size: 'lg',
    icon: User,
  },
};

export const WithStatus: Story = {
  args: {
    type: 'initials',
    size: 'lg',
    initials: 'H',
    showStatus: true,
  },
};

export const WithNotification: Story = {
  args: {
    type: 'icon',
    size: 'lg',
    showNotification: true,
    notification: '2',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Avatar key={size} type="initials" size={size} initials="H" />
      ))}
    </div>
  ),
};
