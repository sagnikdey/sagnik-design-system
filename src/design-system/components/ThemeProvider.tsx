'use client';

/**
 * ThemeProvider
 *
 * Wraps your app and manages:
 *  - Brand theme switching (ship | ship-2)
 *  - Light / dark mode
 *  - Persists selection to localStorage
 *
 * Usage in app/layout.tsx:
 *   import { ThemeProvider } from '@/components/ThemeProvider';
 *   <ThemeProvider defaultTheme="ship" defaultMode="light">
 *     {children}
 *   </ThemeProvider>
 */

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type Theme = 'ship' | 'ship-2';
export type Mode  = 'light' | 'dark';

interface ThemeContextValue {
  theme:     Theme;
  mode:      Mode;
  setTheme:  (theme: Theme) => void;
  setMode:   (mode: Mode) => void;
  toggleMode: () => void;
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const ThemeContext = createContext<ThemeContextValue | null>(null);

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

interface ThemeProviderProps {
  children:      React.ReactNode;
  defaultTheme?: Theme;
  defaultMode?:  Mode;
  /** Storage key prefix — change if you run multiple apps on the same domain */
  storageKey?:   string;
}

export function ThemeProvider({
  children,
  defaultTheme = 'ship',
  defaultMode  = 'light',
  storageKey   = 'ds',
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(defaultTheme);
  const [mode,  setModeState]  = useState<Mode>(defaultMode);
  const [mounted, setMounted]  = useState(false);

  // Hydrate from localStorage after mount to avoid SSR mismatch
  useEffect(() => {
    const savedTheme = localStorage.getItem(`${storageKey}-theme`) as Theme | null;
    const savedMode  = localStorage.getItem(`${storageKey}-mode`)  as Mode  | null;
    if (savedTheme) setThemeState(savedTheme);
    if (savedMode)  setModeState(savedMode);
    setMounted(true);
  }, [storageKey]);

  // Sync to DOM whenever theme or mode changes
  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;

    // Brand theme
    root.setAttribute('data-theme', theme);

    // Dark mode — Tailwind uses .dark class
    if (mode === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-mode', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-mode', 'light');
    }
  }, [theme, mode, mounted]);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    localStorage.setItem(`${storageKey}-theme`, next);
  }, [storageKey]);

  const setMode = useCallback((next: Mode) => {
    setModeState(next);
    localStorage.setItem(`${storageKey}-mode`, next);
  }, [storageKey]);

  const toggleMode = useCallback(() => {
    setMode(mode === 'light' ? 'dark' : 'light');
  }, [mode, setMode]);

  return (
    <ThemeContext.Provider value={{ theme, mode, setTheme, setMode, toggleMode }}>
      {/* Prevent flash of wrong theme before hydration */}
      <style>{`
        :root { color-scheme: ${mode === 'dark' ? 'dark' : 'light'}; }
      `}</style>
      {children}
    </ThemeContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside <ThemeProvider>');
  }
  return ctx;
}

// ---------------------------------------------------------------------------
// ThemeSwitcher — drop-in UI for switching theme + mode
// ---------------------------------------------------------------------------

export function ThemeSwitcher() {
  const { theme, mode, setTheme, toggleMode } = useTheme();

  return (
    <div className="flex items-center gap-3">
      {/* Brand selector */}
      <select
        value={theme}
        onChange={(e) => setTheme(e.target.value as Theme)}
        className="
          rounded-md border border-surface-line bg-surface-base
          px-2 py-1 text-sm text-content-primary
          focus:outline-none focus:ring-2 focus:ring-primary
          transition-colors duration-200
        "
        aria-label="Select brand theme"
      >
        <option value="ship">Ship</option>
        <option value="ship-2">Ship 2.0</option>
      </select>

      {/* Dark mode toggle */}
      <button
        onClick={toggleMode}
        className="
          flex items-center gap-1.5 rounded-md border border-surface-line
          bg-surface-base px-2 py-1 text-sm text-content-primary
          hover:bg-surface-elevated transition-colors duration-200
          focus:outline-none focus:ring-2 focus:ring-primary
        "
        aria-label={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}
      >
        {mode === 'light' ? '🌙 Dark' : '☀️ Light'}
      </button>
    </div>
  );
}
