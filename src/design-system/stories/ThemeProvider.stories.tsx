import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Button, ThemeSwitcher, Typography } from '@/design-system';

const meta = {
  title: 'Design System/ThemeProvider',
  component: ThemeSwitcher,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof ThemeSwitcher>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ThemeSwitcherDemo: Story = {
  render: () => (
    <div className="flex flex-col gap-6 max-w-md">
      <ThemeSwitcher />
      <Typography variant="h4">Theme preview</Typography>
      <Typography variant="paragraph1" color="secondary">
        Use the controls above to switch brand theme (Ship / Ship 2.0) and light/dark mode.
        Components below reflect the active theme.
      </Typography>
      <div className="flex gap-3">
        <Button variant="fill">Primary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
      </div>
    </div>
  ),
};
