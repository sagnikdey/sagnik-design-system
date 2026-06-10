import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ArrowRight, Search } from 'lucide-react';

import { Input } from '@/design-system';

const meta = {
  title: 'Design System/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    iconLeft: { control: false },
    iconRight: { control: false },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
  },
};

export const Required: Story = {
  args: {
    label: 'Password',
    required: true,
    hint: 'Min 8 characters',
    type: 'password',
  },
};

export const WithCaption: Story = {
  args: {
    label: 'Username',
    caption: 'Choose a unique username.',
    placeholder: 'johndoe',
  },
};

export const WithError: Story = {
  args: {
    label: 'Name',
    error: 'This field is required',
    defaultValue: '',
  },
};

export const WithIcons: Story = {
  render: () => (
    <Input
      label="Search"
      placeholder="Search..."
      iconLeft={Search}
      iconRight={ArrowRight}
    />
  ),
};

export const Disabled: Story = {
  args: {
    label: 'Disabled',
    placeholder: 'Cannot edit',
    disabled: true,
  },
};

export const FullWidth: Story = {
  args: {
    label: 'Full width',
    placeholder: 'Spans container',
    fullWidth: true,
  },
  parameters: { layout: 'padded' },
};
