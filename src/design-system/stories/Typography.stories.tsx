import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Typography } from '@/design-system';
import type { TypographyVariant } from '@/design-system';

const meta = {
  title: 'Design System/Typography',
  component: Typography,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Typography>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Heading: Story = {
  args: {
    variant: 'h1',
    children: 'Heading 1',
  },
};

export const Paragraph: Story = {
  args: {
    variant: 'paragraph1',
    color: 'secondary',
    children: 'Body text using the paragraph1 variant with secondary color.',
  },
};

export const Overline: Story = {
  args: {
    variant: 'overline',
    children: 'Section label',
  },
};

export const AllVariants: Story = {
  render: () => {
    const variants: TypographyVariant[] = [
      'display',
      'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'paragraph1', 'paragraph2',
      'subtitle1', 'subtitle2',
      'caption', 'overline', 'button-label',
    ];

    return (
      <div className="flex flex-col gap-4">
        {variants.map((variant) => (
          <Typography key={variant} variant={variant}>
            {variant}
          </Typography>
        ))}
      </div>
    );
  },
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      {(['primary', 'secondary', 'tertiary', 'error', 'success', 'warning', 'info'] as const).map(
        (color) => (
          <Typography key={color} variant="paragraph1" color={color}>
            Color: {color}
          </Typography>
        )
      )}
    </div>
  ),
};
