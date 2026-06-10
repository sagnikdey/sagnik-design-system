import type { Preview } from '@storybook/nextjs-vite';
import React from 'react';

import '@/design-system/tokens/tokens.css';
import '../app/globals.css';
import { ThemeProvider } from '@/design-system';

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
  },
  decorators: [
    (Story) => (
      <ThemeProvider defaultTheme="ship" defaultMode="light" storageKey="storybook-ds">
        <div className="p-6">
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
};

export default preview;