'use client';

import { Button } from '@/src/design-system/components/Button';
import { Badge } from '@/src/design-system/components/Badge';
import { Checkbox } from '@/src/design-system/components/Checkbox';
import { Radio } from '@/src/design-system/components/Radio';
import { Toggle } from '@/src/design-system/components/Toggle';
import { Card, CardHeader, CardImage, CardBody, CardActions } from '@/src/design-system/components/Card';
import { Avatar } from '@/src/design-system/components/Avatar';
import { Typography } from '@/src/design-system/components/Typography';
import { Input } from '@/src/design-system/components/Input';
import { SegmentControls } from '@/src/design-system/components/SegmentControls';
import { Tabs, TabsList, TabsTrigger, TabsPanel } from '@/src/design-system/components/Tabs';
import { useTheme } from '@/src/design-system/components/ThemeProvider';
import { ArrowRight, Plus, Heart, Search, Download, Trash2, Sun, Moon, Mail, AlignLeft, AlignCenter, AlignRight, Home as HomeIcon, Lock, CircleStop, ImageIcon, User } from 'lucide-react';

function Header() {
  const { mode, toggleMode } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-(--color-utility-stroke-tertiary) bg-(--color-surface-base)/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-lg font-bold text-(--color-type-black-primary)">
            Shipwright
          </h1>
          <p className="text-xs text-(--color-type-black-tertiary) tracking-wide">
            Design System
          </p>
        </div>
        <button
          onClick={toggleMode}
          className="
            flex items-center gap-2 rounded-full border border-(--color-utility-stroke-secondary)
            bg-(--color-surface-base) px-4 py-2 text-sm text-(--color-type-black-primary)
            hover:bg-(--color-surface-base-plus-1) transition-colors duration-200
          "
          aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
        >
          {mode === 'light' ? <Moon size={14} /> : <Sun size={14} />}
          {mode === 'light' ? 'Dark' : 'Light'}
        </button>
      </div>
    </header>
  );
}

interface SectionProps {
  number: string;
  title: string;
  children: React.ReactNode;
}

function Section({ number, title, children }: SectionProps) {
  return (
    <section className="grid grid-cols-[48px_1fr] gap-6 py-12 border-b border-(--color-utility-stroke-tertiary) last:border-b-0">
      <span className="text-xs font-mono text-(--color-type-black-tertiary) pt-1">
        #{number}
      </span>
      <div className="space-y-6">
        <h2 className="text-sm font-semibold uppercase tracking-[1.5px] text-(--color-type-black-secondary)">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-(--color-surface-base) text-(--color-type-black-primary)">
      <Header />

      <main className="mx-auto max-w-5xl px-6 py-8">
        {/* --- #01 Button / Standard --- */}
        <Section number="01" title="Button / Standard">
          <div className="space-y-8">
            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">Fill · Outline · Ghost</p>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="fill">Button</Button>
                <Button variant="outline">Button</Button>
                <Button variant="ghost">Button</Button>
                <Button variant="fill" disabled>Disabled</Button>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">With icons</p>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="fill" iconLeft={Plus}>Add item</Button>
                <Button variant="outline" iconRight={ArrowRight}>Continue</Button>
                <Button variant="ghost" iconLeft={Download}>Download</Button>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">Loading</p>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="fill" loading>Saving</Button>
                <Button variant="outline" loading>Loading</Button>
              </div>
            </div>
          </div>
        </Section>

        {/* --- #02 Button / Small --- */}
        <Section number="02" title="Button / Small">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="fill" size="sm">Button</Button>
              <Button variant="outline" size="sm">Button</Button>
              <Button variant="ghost" size="sm">Button</Button>
              <Button variant="fill" size="sm" disabled>Disabled</Button>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="fill" size="sm" iconLeft={Plus}>Add</Button>
              <Button variant="outline" size="sm" iconRight={ArrowRight}>Next</Button>
              <Button variant="ghost" size="sm" iconLeft={Search}>Search</Button>
            </div>
          </div>
        </Section>

        {/* --- #03 Button / Icon --- */}
        <Section number="03" title="Button / Icon">
          <div className="space-y-3">
            <p className="text-xs text-(--color-type-black-tertiary)">48×48 icon-only buttons</p>
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="fill" icon={Plus} aria-label="Add" />
              <Button variant="outline" icon={Heart} aria-label="Favorite" />
              <Button variant="ghost" icon={Search} aria-label="Search" />
              <Button variant="fill" icon={Download} aria-label="Download" />
              <Button variant="outline" icon={Trash2} aria-label="Delete" />
              <Button variant="fill" icon={ArrowRight} disabled aria-label="Next" />
            </div>
          </div>
        </Section>

        {/* --- #04 Button / Number --- */}
        <Section number="04" title="Button / Number">
          <div className="space-y-3">
            <p className="text-xs text-(--color-type-black-tertiary)">48×48 compact numeric labels</p>
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="fill" number={1} />
              <Button variant="fill" number={2} />
              <Button variant="fill" number={3} />
              <Button variant="outline" number={4} />
              <Button variant="outline" number={5} />
              <Button variant="ghost" number={6} />
              <Button variant="ghost" number={7} />
              <Button variant="fill" number={99} disabled />
            </div>
          </div>
        </Section>

        {/* --- #05 Badge --- */}
        <Section number="05" title="Badge">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">High contrast (with text)</p>
              <div className="flex flex-wrap items-center gap-3">
                <Badge sentiment="neutral" contrast="high">2</Badge>
                <Badge sentiment="positive" contrast="high">3</Badge>
                <Badge sentiment="informative" contrast="high">5</Badge>
                <Badge sentiment="negative" contrast="high">!</Badge>
                <Badge sentiment="warning" contrast="high">1</Badge>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">Default contrast (with text)</p>
              <div className="flex flex-wrap items-center gap-3">
                <Badge sentiment="neutral" contrast="default">2</Badge>
                <Badge sentiment="positive" contrast="default">3</Badge>
                <Badge sentiment="informative" contrast="default">5</Badge>
                <Badge sentiment="negative" contrast="default">!</Badge>
                <Badge sentiment="warning" contrast="default">1</Badge>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">Dot only (high)</p>
              <div className="flex flex-wrap items-center gap-3">
                <Badge sentiment="neutral" contrast="high" dot />
                <Badge sentiment="positive" contrast="high" dot />
                <Badge sentiment="informative" contrast="high" dot />
                <Badge sentiment="negative" contrast="high" dot />
                <Badge sentiment="warning" contrast="high" dot />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">Dot only (low)</p>
              <div className="flex flex-wrap items-center gap-3">
                <Badge sentiment="neutral" contrast="low" dot />
                <Badge sentiment="positive" contrast="low" dot />
                <Badge sentiment="informative" contrast="low" dot />
                <Badge sentiment="negative" contrast="low" dot />
                <Badge sentiment="warning" contrast="low" dot />
              </div>
            </div>
          </div>
        </Section>

        {/* --- #06 Checkbox --- */}
        <Section number="06" title="Checkbox">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">States</p>
              <div className="flex flex-col gap-4">
                <Checkbox label="Unchecked" />
                <Checkbox label="Checked" defaultChecked />
                <Checkbox label="Disabled unchecked" disabled />
                <Checkbox label="Disabled checked" disabled checked />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">Label position</p>
              <div className="flex flex-col gap-4">
                <Checkbox label="Label right (default)" labelPosition="right" defaultChecked />
                <Checkbox label="Label left" labelPosition="left" defaultChecked />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">No label</p>
              <div className="flex items-center gap-4">
                <Checkbox aria-label="Option A" />
                <Checkbox aria-label="Option B" defaultChecked />
                <Checkbox aria-label="Option C" disabled />
              </div>
            </div>
          </div>
        </Section>

        {/* --- #07 Input --- */}
        <Section number="07" title="Input">
          <div className="space-y-6 max-w-md">
            <Input
              label="Email"
              hint="Optional"
              placeholder="giorgio@armani.com"
              iconLeft={Mail}
              caption="We'll never share your email."
            />
            <Input
              label="Search"
              placeholder="Search anything..."
              iconLeft={Search}
              iconRight={ArrowRight}
            />
            <Input
              label="Required field"
              placeholder="Enter value"
              required
            />
            <Input
              label="With error"
              placeholder="Enter value"
              error="This field is required"
              required
            />
            <Input
              label="Disabled"
              placeholder="Cannot edit"
              disabled
            />
          </div>
        </Section>

        {/* --- #08 Radio --- */}
        <Section number="08" title="Radio">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">States</p>
              <div className="flex flex-col gap-4">
                <Radio name="plan" value="basic" label="Unchecked" />
                <Radio name="plan" value="pro" label="Checked" defaultChecked />
                <Radio name="plan-disabled" value="off" label="Disabled unchecked" disabled />
                <Radio name="plan-disabled" value="on" label="Disabled checked" disabled checked />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">Label position</p>
              <div className="flex flex-col gap-4">
                <Radio name="align" value="right" label="Label right (default)" labelPosition="right" defaultChecked />
                <Radio name="align" value="left" label="Label left" labelPosition="left" />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">No label</p>
              <div className="flex items-center gap-4">
                <Radio name="solo" value="a" aria-label="Option A" />
                <Radio name="solo" value="b" aria-label="Option B" defaultChecked />
                <Radio name="solo" value="c" aria-label="Option C" disabled />
              </div>
            </div>
          </div>
        </Section>

        {/* --- #09 Segment Controls --- */}
        <Section number="09" title="Segment Controls">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">Text</p>
              <SegmentControls
                variant="text"
                defaultValue="first"
                options={[
                  { value: 'first', label: 'First' },
                  { value: 'second', label: 'Second' },
                  { value: 'third', label: 'Third' },
                ]}
              />
            </div>

            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">Icon</p>
              <SegmentControls
                variant="icon"
                defaultValue="left"
                aria-label="Text alignment"
                options={[
                  { value: 'left', icon: AlignLeft },
                  { value: 'center', icon: AlignCenter },
                  { value: 'right', icon: AlignRight },
                ]}
              />
            </div>
          </div>
        </Section>

        {/* --- #10 Tabs --- */}
        <Section number="10" title="Tabs">
          <Tabs defaultValue="account">
            <TabsList>
              <TabsTrigger value="account" label="Account" icon={HomeIcon} />
              <TabsTrigger value="password" label="Password" icon={Lock} />
              <TabsTrigger value="disabled" label="Disabled" icon={Heart} disabled />
            </TabsList>
            <TabsPanel value="account">
              <p className="text-sm text-(--color-type-black-secondary)">
                Manage your profile and preferences.
              </p>
            </TabsPanel>
            <TabsPanel value="password">
              <p className="text-sm text-(--color-type-black-secondary)">
                Update your password and security settings.
              </p>
            </TabsPanel>
          </Tabs>
        </Section>

        {/* --- #11 Card --- */}
        <Section number="11" title="Card">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">Full card (all sections)</p>
              <Card>
                <CardHeader
                  title="Primary Text"
                  subtitle="Secondary text"
                  showLeadingAction
                  leadingAction="avatar"
                  showTrailingIcon
                  trailingIcon={CircleStop}
                />
                <CardImage alt="Placeholder" showIcon icon={ImageIcon} />
                <CardBody
                  variant="text-trailing"
                  title="Title"
                  subtitle="Subtitle"
                  trailingLabel="00"
                  trailingIcon={CircleStop}
                />
                <CardActions direction="vertical">
                  <Button fullWidth>Button</Button>
                  <Button variant="outline" fullWidth>Button</Button>
                </CardActions>
              </Card>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">Section toggles</p>
              <Card showImage={false} showButtons={false}>
                <CardHeader
                  title="Header only"
                  subtitle="Body text below"
                  showTrailingIcon={false}
                  showLeadingAction={false}
                />
                <CardBody variant="text-only" title="Title" subtitle="Subtitle" paragraph="Paragraph text" showParagraph />
              </Card>
            </div>
          </div>
        </Section>

        {/* --- #12 Avatar --- */}
        <Section number="12" title="Avatar">
          <div className="space-y-8">
            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">Sizes — Initials</p>
              <div className="flex flex-wrap items-end gap-6">
                <Avatar type="initials" initials="H" size="xs" showStatus showNotification />
                <Avatar type="initials" initials="H" size="sm" showStatus showNotification />
                <Avatar type="initials" initials="H" size="md" showStatus showNotification />
                <Avatar type="initials" initials="H" size="lg" showStatus showNotification />
                <Avatar type="initials" initials="H" size="xl" showStatus showNotification />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">Types — lg</p>
              <div className="flex flex-wrap items-center gap-6">
                <Avatar type="image" size="lg" alt="User" />
                <Avatar type="initials" initials="H" size="lg" />
                <Avatar type="icon" icon={User} size="lg" />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">Status & notification</p>
              <div className="flex flex-wrap items-center gap-6">
                <Avatar type="initials" initials="A" size="lg" />
                <Avatar type="initials" initials="B" size="lg" showStatus />
                <Avatar type="initials" initials="C" size="lg" showNotification notification="2" />
                <Avatar type="initials" initials="D" size="lg" showStatus showNotification notification="2" />
              </div>
            </div>
          </div>
        </Section>

        {/* --- #13 Typography --- */}
        <Section number="13" title="Typography">
          <div className="space-y-6">
            <div className="space-y-4">
              <Typography variant="h1">Heading 1</Typography>
              <Typography variant="h2">Heading 2</Typography>
              <Typography variant="h3">Heading 3</Typography>
              <Typography variant="h4">Heading 4</Typography>
              <Typography variant="h5">Heading 5</Typography>
              <Typography variant="h6">Heading 6</Typography>
            </div>
            <div className="space-y-3 pt-4 border-t border-(--color-utility-stroke-tertiary)">
              <Typography variant="paragraph1">
                Paragraph 1 — body text at 16px with 0.5px letter spacing.
              </Typography>
              <Typography variant="subtitle1">Subtitle 1</Typography>
              <Typography variant="paragraph2" color="secondary">
                Paragraph 2 — secondary caption-scale body at 12px.
              </Typography>
              <Typography variant="subtitle2">Subtitle 2</Typography>
              <Typography variant="caption" color="tertiary">Caption text</Typography>
              <Typography variant="overline">Overline label</Typography>
              <Typography variant="button-label">Button label</Typography>
            </div>
            <div className="space-y-2 pt-4 border-t border-(--color-utility-stroke-tertiary)">
              <p className="text-xs text-(--color-type-black-tertiary)">Bold headings</p>
              <Typography variant="h3" weight="bold">Heading 3 Bold</Typography>
              <Typography variant="h5" weight="bold">Heading 5 Bold</Typography>
            </div>
          </div>
        </Section>

        {/* --- #14 Toggle --- */}
        <Section number="14" title="Toggle">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">States</p>
              <div className="flex flex-wrap items-center gap-6">
                <Toggle label="Off" />
                <Toggle label="On" defaultChecked />
                <Toggle label="Disabled off" disabled />
                <Toggle label="Disabled on" disabled defaultChecked />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">Label direction</p>
              <div className="flex flex-wrap items-center gap-6">
                <Toggle label="Label right (default)" labelPosition="right" defaultChecked />
                <Toggle label="Label left" labelPosition="left" />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-(--color-type-black-tertiary)">No label</p>
              <div className="flex flex-wrap items-center gap-6">
                <Toggle aria-label="Option A" />
                <Toggle aria-label="Option B" defaultChecked />
                <Toggle aria-label="Option C" disabled />
              </div>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-(--color-utility-stroke-tertiary) py-6">
        <div className="mx-auto max-w-5xl px-6 flex items-center justify-between">
          <p className="text-xs text-(--color-type-black-tertiary)">
            Shipwright Design System
          </p>
          <p className="text-xs text-(--color-type-black-tertiary)">
            Figma → Code
          </p>
        </div>
      </footer>
    </div>
  );
}
