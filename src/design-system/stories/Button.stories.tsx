import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ArrowRight, Plus } from 'lucide-react';
import { fn } from 'storybook/test';

import { Button } from '@/design-system';

const meta = {
  title: 'Design System/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { onClick: fn() },
  argTypes: {
    iconLeft: { control: false },
    iconRight: { control: false },
    icon: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Fill: Story = {
  args: {
    variant: 'fill',
    children: 'Button',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Button',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Button',
  },
};

export const Small: Story = {
  args: {
    variant: 'fill',
    size: 'sm',
    children: 'Small',
  },
};

export const WithIcons: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="fill" iconLeft={Plus}>
        Add item
      </Button>
      <Button variant="outline" iconRight={ArrowRight}>
        Continue
      </Button>
    </div>
  ),
};

export const IconOnly: Story = {
  render: () => (
    <Button variant="fill" icon={Plus} aria-label="Add" />
  ),
};

export const Number: Story = {
  args: {
    variant: 'outline',
    number: 3,
  },
};

export const Loading: Story = {
  args: {
    variant: 'fill',
    loading: true,
    children: 'Saving',
  },
};

export const Disabled: Story = {
  args: {
    variant: 'fill',
    disabled: true,
    children: 'Disabled',
  },
};

export const FullWidth: Story = {
  args: {
    variant: 'fill',
    fullWidth: true,
    children: 'Full width',
  },
  parameters: { layout: 'padded' },
};
