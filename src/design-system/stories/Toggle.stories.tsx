import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Toggle } from '@/design-system';

const meta = {
  title: 'Design System/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {
  args: {
    label: 'Notifications',
  },
};

export const On: Story = {
  args: {
    label: 'Dark mode',
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled',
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
    'aria-label': 'Toggle setting',
  },
};
