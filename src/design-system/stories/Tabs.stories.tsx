import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Home, Lock, Settings } from 'lucide-react';

import { Tabs, TabsList, TabsPanel, TabsTrigger } from '@/design-system';

const meta = {
  title: 'Design System/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account" label="Account" icon={Home} />
        <TabsTrigger value="password" label="Password" icon={Lock} />
        <TabsTrigger value="settings" label="Settings" icon={Settings} />
      </TabsList>
      <TabsPanel value="account">
        <p className="text-sm">Manage your account settings and preferences.</p>
      </TabsPanel>
      <TabsPanel value="password">
        <p className="text-sm">Update your password and security options.</p>
      </TabsPanel>
      <TabsPanel value="settings">
        <p className="text-sm">Configure application settings.</p>
      </TabsPanel>
    </Tabs>
  ),
};

export const WithDisabledTab: Story = {
  render: () => (
    <Tabs defaultValue="first">
      <TabsList>
        <TabsTrigger value="first" label="First" icon={Home} />
        <TabsTrigger value="second" label="Second" icon={Lock} disabled />
        <TabsTrigger value="third" label="Third" icon={Settings} />
      </TabsList>
      <TabsPanel value="first">First panel content</TabsPanel>
      <TabsPanel value="third">Third panel content</TabsPanel>
    </Tabs>
  ),
};
