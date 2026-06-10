import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Radio } from '@/design-system';

const meta = {
  title: 'Design System/Radio',
  component: Radio,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {
  args: {
    name: 'plan',
    label: 'Basic',
    value: 'basic',
  },
};

export const Checked: Story = {
  args: {
    name: 'plan-checked',
    label: 'Pro',
    value: 'pro',
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    name: 'plan-disabled',
    label: 'Enterprise',
    value: 'enterprise',
    disabled: true,
  },
};

export const LabelLeft: Story = {
  args: {
    name: 'plan-left',
    label: 'Left label',
    value: 'left',
    labelPosition: 'left',
    defaultChecked: true,
  },
};

export const Group: Story = {
  render: () => (
    <fieldset className="flex flex-col gap-3 border-0 p-0">
      <legend className="mb-2 text-sm font-medium">Select a plan</legend>
      <Radio name="plan-group" label="Basic" value="basic" defaultChecked />
      <Radio name="plan-group" label="Pro" value="pro" />
      <Radio name="plan-group" label="Enterprise" value="enterprise" disabled />
    </fieldset>
  ),
};
