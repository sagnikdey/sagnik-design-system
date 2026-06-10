/**
 * Design System — TypeScript Token Constants
 * Source: Shipwright Figma variables (exported via use_figma → figma-variables.json)
 *
 * Structure mirrors Figma exactly:
 *   .Primitive  → raw color ramps + number scale
 *   .helper     → documentation colors
 *   Color Mode  → semantic aliases (light/dark) pointing to .Primitive
 */

import figmaExport from './figma-variables.json';

// ---------------------------------------------------------------------------
// FIGMA → CSS VARIABLE MAP
// ---------------------------------------------------------------------------

/** Convert a Figma variable path to its CSS custom property name. */
export function figmaPathToCssVar(path: string): string {
  return (
    '--' +
    path
      .toLowerCase()
      .replace(/light blue/gi, 'light-blue')
      .replace(/ \+/g, '-plus-')
      .replace(/\//g, '-')
      .replace(/ /g, '-')
  );
}

/** Resolve a Color Mode alias to its primitive hex value. */
function resolve(alias: string): string {
  return (figmaExport.primitive.colors as Record<string, string>)[alias] ?? alias;
}

/** Maps every Figma Color Mode variable to its CSS custom property. */
export const figmaVariables = Object.fromEntries(
  Object.keys(figmaExport.colorMode.light).map((path) => [path, figmaPathToCssVar(path)])
) as Record<string, string>;

// ---------------------------------------------------------------------------
// COLORS (resolved Light mode hex values — use CSS vars for mode-aware styling)
// ---------------------------------------------------------------------------

const light = figmaExport.colorMode.light;

export const colors = {
  brand: {
    primary: {
      light: resolve(light['Color/Brand/Primary/Light']),
      main:  resolve(light['Color/Brand/Primary/Main']),
      dark:  resolve(light['Color/Brand/Primary/Dark']),
    },
    secondary: {
      light: resolve(light['Color/Brand/Secondary/Light']),
      main:  resolve(light['Color/Brand/Secondary/Main']),
      dark:  resolve(light['Color/Brand/Secondary/Dark']),
    },
  },
  interactive: {
    default: {
      active:   resolve(light['Color/Interactive/Default/Active']),
      hover:    resolve(light['Color/Interactive/Default/Hover']),
      pressed:  resolve(light['Color/Interactive/Default/Pressed']),
      focused:  resolve(light['Color/Interactive/Default/Focused']),
      disabled: resolve(light['Color/Interactive/Default/Disabled']),
    },
    confirmation: {
      active:   resolve(light['Color/Interactive/Confirmation/Active']),
      hover:    resolve(light['Color/Interactive/Confirmation/Hover']),
      pressed:  resolve(light['Color/Interactive/Confirmation/Pressed']),
      focused:  resolve(light['Color/Interactive/Confirmation/Focused']),
      disabled: resolve(light['Color/Interactive/Confirmation/Disabled']),
    },
    destructive: {
      active:   resolve(light['Color/Interactive/Destructive/Active']),
      hover:    resolve(light['Color/Interactive/Destructive/Hover']),
      pressed:  resolve(light['Color/Interactive/Destructive/Pressed']),
      focused:  resolve(light['Color/Interactive/Destructive/Focused']),
      disabled: resolve(light['Color/Interactive/Destructive/Disabled']),
    },
  },
  utility: {
    warning: {
      light: resolve(light['Color/Utility/Warning/Light']),
      main:  resolve(light['Color/Utility/Warning/Main']),
      dark:  resolve(light['Color/Utility/Warning/Dark']),
    },
    information: {
      light: resolve(light['Color/Utility/Information/Light']),
      main:  resolve(light['Color/Utility/Information/Main']),
      dark:  resolve(light['Color/Utility/Information/Dark']),
    },
    success: {
      light: resolve(light['Color/Utility/Success/Light']),
      main:  resolve(light['Color/Utility/Success/Main']),
      dark:  resolve(light['Color/Utility/Success/Dark']),
    },
    error: {
      light: resolve(light['Color/Utility/Error/Light']),
      main:  resolve(light['Color/Utility/Error/Main']),
      dark:  resolve(light['Color/Utility/Error/Dark']),
    },
    stroke: {
      primary:   resolve(light['Color/Utility/Stroke/Primary']),
      secondary: resolve(light['Color/Utility/Stroke/Secondary']),
      tertiary:  resolve(light['Color/Utility/Stroke/Tertiary']),
    },
  },
  surface: {
    base:  resolve(light['Color/Surface/Base']),
    base1: resolve(light['Color/Surface/Base +1']),
    base2: resolve(light['Color/Surface/Base +2']),
  },
  type: {
    black: {
      primary:   resolve(light['Color/Type/Black/Primary']),
      secondary: resolve(light['Color/Type/Black/Secondary']),
      tertiary:  resolve(light['Color/Type/Black/Tertiary']),
      disabled:  resolve(light['Color/Type/Black/Disabled']),
    },
    white: {
      primary:   resolve(light['Color/Type/White/Primary']),
      secondary: resolve(light['Color/Type/White/Secondary']),
      tertiary:  resolve(light['Color/Type/White/Tertiary']),
      disabled:  resolve(light['Color/Type/White/Disabled']),
    },
  },
  grey: {
    light: resolve(light['Color/Grey/Light']),
    main:  resolve(light['Color/Grey/Main']),
    dark:  resolve(light['Color/Grey/Dark']),
  },
} as const;

export type ColorToken = typeof colors;

// ---------------------------------------------------------------------------
// GAP / RADIUS (from Color Mode aliases → Number scale)
// ---------------------------------------------------------------------------

const numberScale = figmaExport.primitive.numbers as Record<string, number>;

export const gaps = Object.fromEntries(
  Object.entries(figmaExport.colorMode.light)
    .filter(([k]) => k.startsWith('Gap/'))
    .map(([k, alias]) => {
      const num = numberScale[alias] ?? parseInt(alias.replace('Number/', ''), 10);
      return [k.replace('Gap/', '').toLowerCase(), `${num}px`];
    })
) as Record<string, string>;

export const radii = Object.fromEntries(
  Object.entries(figmaExport.colorMode.light)
    .filter(([k]) => k.startsWith('Radius/'))
    .map(([k, alias]) => {
      const num = numberScale[alias] ?? parseInt(alias.replace('Number/', ''), 10);
      return [k.replace('Radius/', '').toLowerCase(), `${num}px`];
    })
) as Record<string, string>;

export const buttonTokens = {
  borderRadius:        radii.circle,
  heightMd:            '48px',
  heightSm:            '32px',
  paddingXMd:          gaps.xl,
  paddingYMd:          gaps.lg,
  paddingXSm:          gaps.lg,
  paddingYSm:          gaps.sm,
  outlineGhostHoverBg: 'rgba(33, 85, 149, 0.1)',
  focusRingWidth:      '2px',
  focusRingOffset:     '4px',
} as const;

// ---------------------------------------------------------------------------
// TYPOGRAPHY (Figma local text styles)
// ---------------------------------------------------------------------------

export const fontFamilies = {
  inter:      "'Inter', sans-serif",
  sourceSans: "'Source Sans Pro', sans-serif",
  sfPro:      "'SF Pro Text', -apple-system, BlinkMacSystemFont, sans-serif",
} as const;

/** Figma typescale (4092:12768) — mirrors tokens.css --type-set-* variables */
export const typeStyles = {
  display:    { fontFamily: fontFamilies.inter, fontSize: '160px',   fontWeight: 900, lineHeight: '1',    letterSpacing: '-2px' },
  h1:         { fontFamily: fontFamilies.inter, fontSize: '89.76px', fontWeight: 400, lineHeight: '112px', letterSpacing: '-1.5px' },
  h2:         { fontFamily: fontFamilies.inter, fontSize: '67.34px', fontWeight: 400, lineHeight: '72px',  letterSpacing: '-0.5px' },
  h3:         { fontFamily: fontFamilies.inter, fontSize: '50.52px', fontWeight: 400, lineHeight: '56px',  letterSpacing: '0px' },
  h4:         { fontFamily: fontFamilies.inter, fontSize: '37.9px',  fontWeight: 400, lineHeight: '40px',  letterSpacing: '0.25px' },
  h5:         { fontFamily: fontFamilies.inter, fontSize: '28.43px', fontWeight: 400, lineHeight: '32px',  letterSpacing: '-0.18px' },
  h6:         { fontFamily: fontFamilies.inter, fontSize: '21.33px', fontWeight: 400, lineHeight: '24px',  letterSpacing: '0px' },
  paragraph1: { fontFamily: fontFamilies.inter, fontSize: '16px',    fontWeight: 400, lineHeight: '24px',  letterSpacing: '0.5px' },
  paragraph2: { fontFamily: fontFamilies.inter, fontSize: '12px',    fontWeight: 400, lineHeight: '16px',  letterSpacing: '0px' },
  subtitle1:  { fontFamily: fontFamilies.inter, fontSize: '16px',    fontWeight: 600, lineHeight: '24px',  letterSpacing: '0.5px' },
  subtitle2:  { fontFamily: fontFamilies.inter, fontSize: '12px',    fontWeight: 600, lineHeight: '24px',  letterSpacing: '0.1px' },
  caption:    { fontFamily: fontFamilies.inter, fontSize: '12px',    fontWeight: 400, lineHeight: '16px',  letterSpacing: '0.4px' },
  overline:   { fontFamily: fontFamilies.inter, fontSize: '12px',    fontWeight: 600, lineHeight: '16px',  letterSpacing: '1.5px', textTransform: 'uppercase' as const },
  button: {
    fontFamily: fontFamilies.inter,
    fontSize: '12px',
    fontWeight: 700,
    lineHeight: '16px',
    letterSpacing: '1.25px',
    textTransform: 'uppercase' as const,
  },
  helperBody: {
    fontFamily: fontFamilies.sourceSans,
    fontSize: '14px',
    fontWeight: 400,
    lineHeight: '22px',
    letterSpacing: '0px',
  },
} as const;

// ---------------------------------------------------------------------------
// THEMES
// ---------------------------------------------------------------------------

export type Theme = 'ship' | 'ship-2';
export type Mode = 'light' | 'dark';

export const themeAttribute = 'data-theme';
export const modeAttribute  = 'data-mode';

export function applyTheme(
  element: HTMLElement,
  theme: Theme = 'ship',
  mode: Mode = 'light'
): void {
  element.setAttribute(themeAttribute, theme);
  if (mode === 'dark') {
    element.classList.add('dark');
    element.setAttribute(modeAttribute, 'dark');
  } else {
    element.classList.remove('dark');
    element.setAttribute(modeAttribute, 'light');
  }
}
