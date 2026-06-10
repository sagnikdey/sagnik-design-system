import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Checkbox } from '@/design-system';

const meta = {
  title: 'Design System/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {
  args: {
    label: 'Accept terms',
  },
};

export const Checked: Story = {
  args: {
    label: 'Remember me',
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled option',
    disabled: true,
  },
};

export const LabelLeft: Story = {
  args: {
    label: 'Label on left',
    labelPosition: 'left',
    defaultChecked: true,
  },
};

export const NoLabel: Story = {
  args: {
    'aria-label': 'Toggle option',
  },
};
