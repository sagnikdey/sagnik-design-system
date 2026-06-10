# Design System — Setup Guide

Generated from: `global.json`, `ship.json`, `Ship 2.0.json`

---

## File structure

```
design-system/
├── tokens/
│   ├── tokens.css       ← CSS variables (import in root layout)
│   └── tokens.ts        ← TypeScript constants for programmatic use
├── components/
│   ├── ThemeProvider.tsx ← Theme + dark mode context
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Badge.tsx
│   ├── Input.tsx
│   └── Typography.tsx
├── tailwind.config.ts   ← Drop into project root
└── index.ts             ← Barrel export
```

---

## 1 — Copy files

Place the `design-system/` folder inside your Next.js project, typically at:

```
your-project/
├── src/
│   └── design-system/   ← here
├── app/
└── ...
```

Or drop it at the root level alongside `app/` and alias it (see step 4).

---

## 2 — Install dependencies

```bash
npm install tailwindcss @tailwindcss/typography postcss autoprefixer
# If you want next-themes for SSR-safe dark mode (recommended):
npm install next-themes
```

---

## 3 — Tailwind config

Replace (or merge) your `tailwind.config.ts` with the one provided.

Create `postcss.config.js` if you don't have one:

```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

---

## 4 — Import tokens CSS in your root layout

```tsx
// app/layout.tsx
import '@/design-system/tokens/tokens.css';
import './globals.css'; // your existing global styles

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

---

## 5 — Wrap your app with ThemeProvider

```tsx
// app/layout.tsx
import '@/design-system/tokens/tokens.css';
import { ThemeProvider } from '@/design-system';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider defaultTheme="ship" defaultMode="light">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

> `suppressHydrationWarning` is needed on `<html>` because ThemeProvider adds
> `data-theme` and `class` attributes on the client after hydration.

---

## 6 — Path alias (optional but recommended)

In `tsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": {
      "@/design-system": ["./src/design-system/index.ts"],
      "@/design-system/*": ["./src/design-system/*"]
    }
  }
}
```

---

## 7 — Use components

```tsx
import { Button, Card, CardHeader, CardBody, Badge, Input, Typography } from '@/design-system';

export default function Page() {
  return (
    <Card variant="elevated">
      <CardHeader
        title={<Typography variant="h5">Monthly Report</Typography>}
        subtitle="June 2026"
        action={<Badge variant="success" dot>Active</Badge>}
      />
      <CardBody>
        <Input label="Filter by" placeholder="Search…" />
      </CardBody>
      <div className="mt-4 flex gap-2">
        <Button variant="primary" size="md">Save changes</Button>
        <Button variant="ghost"   size="md">Cancel</Button>
      </div>
    </Card>
  );
}
```

---

## 8 — Theme switching

```tsx
'use client';
import { useTheme, ThemeSwitcher } from '@/design-system';

// Drop-in switcher UI:
<ThemeSwitcher />

// Or control manually:
const { setTheme, toggleMode } = useTheme();
<button onClick={() => setTheme('ship-2')}>Switch to Ship 2.0</button>
<button onClick={toggleMode}>Toggle dark mode</button>
```

---

## 9 — Adding a new brand theme

1. Add a new block in `tokens/tokens.css`:

```css
[data-theme="my-brand"] {
  --color-primary-main:  #your-color;
  --color-primary-dark:  #your-dark;
  --color-primary-light: #your-light;
  /* … override any token you need */
}
```

2. Add `'my-brand'` to the `Theme` union type in `tokens/tokens.ts` and `ThemeProvider.tsx`.

3. Done — all components pick it up automatically via CSS variables.

---

## Component API reference

### Button
| Prop | Type | Default |
|------|------|---------|
| `variant` | `primary \| secondary \| outline \| ghost \| danger` | `primary` |
| `size` | `sm \| md \| lg` | `md` |
| `loading` | `boolean` | `false` |
| `fullWidth` | `boolean` | `false` |
| `iconLeft` | `ReactNode` | — |
| `iconRight` | `ReactNode` | — |

### Card
| Prop | Type | Default |
|------|------|---------|
| `variant` | `elevated \| outlined \| filled \| ghost` | `elevated` |
| `padding` | `none \| sm \| md \| lg` | `md` |
| `clickable` | `boolean` | `false` |

### Badge
| Prop | Type | Default |
|------|------|---------|
| `variant` | `primary \| secondary \| success \| warning \| error \| info \| grey \| outline` | `primary` |
| `size` | `sm \| md \| lg` | `md` |
| `dot` | `boolean` | `false` |

### Input
| Prop | Type | Default |
|------|------|---------|
| `label` | `string` | — |
| `hint` | `string` | — |
| `error` | `string` | — |
| `size` | `sm \| md \| lg` | `md` |
| `iconLeft` | `ReactNode` | — |
| `iconRight` | `ReactNode` | — |

### Typography
| Prop | Type | Default |
|------|------|---------|
| `variant` | `h1–h6 \| paragraph1 \| paragraph2 \| subtitle1 \| subtitle2 \| caption \| overline \| button-label \| display` | `paragraph1` |
| `color` | `primary \| secondary \| tertiary \| disabled \| error \| success \| warning \| info \| inherit` | `primary` |
| `as` | `ElementType` | semantic default |
| `truncate` | `boolean` | `false` |
| `clamp` | `number` | — |
| `align` | `left \| center \| right` | — |
