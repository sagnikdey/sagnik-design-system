import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Heart, Search, Settings } from 'lucide-react';

import { Icon } from '@/design-system';
import type { IconColor, IconSize } from '@/design-system';

const meta = {
  title: 'Design System/Icon',
  component: Icon,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    icon: { control: false },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: Search,
    size: 'md',
    color: 'primary',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as IconSize[]).map((size) => (
        <Icon key={size} icon={Heart} size={size} color="brand" />
      ))}
    </div>
  ),
};

export const AllColors: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      {([
        'primary', 'secondary', 'tertiary', 'brand',
        'interactive', 'success', 'warning', 'error', 'info',
      ] as IconColor[]).map((color) => (
        <Icon key={color} icon={Settings} size="lg" color={color} />
      ))}
    </div>
  ),
};
