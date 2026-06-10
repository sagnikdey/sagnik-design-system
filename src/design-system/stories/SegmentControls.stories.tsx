import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Grid3x3, List, Rows3 } from 'lucide-react';

import { SegmentControls } from '@/design-system';

const textOptions = [
  { value: 'first', label: 'First' },
  { value: 'second', label: 'Second' },
  { value: 'third', label: 'Third' },
];

const iconOptions = [
  { value: 'list', icon: List },
  { value: 'grid', icon: Grid3x3 },
  { value: 'rows', icon: Rows3 },
];

const meta = {
  title: 'Design System/SegmentControls',
  component: SegmentControls,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    options: { control: false },
  },
} satisfies Meta<typeof SegmentControls>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = {
  args: {
    options: textOptions,
    defaultValue: 'first',
  },
};

export const Icon: Story = {
  args: {
    variant: 'icon',
    options: iconOptions,
    defaultValue: 'list',
  },
};

export const WithDisabledOption: Story = {
  args: {
    options: [
      { value: 'first', label: 'First' },
      { value: 'second', label: 'Second', disabled: true },
      { value: 'third', label: 'Third' },
    ],
    defaultValue: 'first',
  },
};
