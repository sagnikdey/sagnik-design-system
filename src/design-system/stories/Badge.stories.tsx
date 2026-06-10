import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Badge } from '@/design-system';

const meta = {
  title: 'Design System/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    sentiment: 'neutral',
    contrast: 'high',
    children: '3',
  },
};

export const Dot: Story = {
  args: {
    sentiment: 'informative',
    contrast: 'high',
    dot: true,
  },
};

export const AllSentiments: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {(['neutral', 'positive', 'informative', 'negative', 'warning'] as const).map(
        (sentiment) => (
          <Badge key={sentiment} sentiment={sentiment} contrast="high">
            {sentiment[0].toUpperCase()}
          </Badge>
        )
      )}
    </div>
  ),
};

export const ContrastLevels: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {(['high', 'default', 'low'] as const).map((contrast) => (
        <Badge key={contrast} sentiment="positive" contrast={contrast}>
          {contrast}
        </Badge>
      ))}
    </div>
  ),
};
