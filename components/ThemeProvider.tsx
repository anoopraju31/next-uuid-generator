'use client';

import { createContext, useContext, useEffect, useState, useCallback, type FC, type ReactNode } from 'react';
import { Toaster } from 'sonner';

export type Theme = 'light' | 'dark';

type ThemeContextValue = {
  theme: Theme;
  mounted: boolean;
  setTheme: (next: Theme) => void;
};

const STORAGE_KEY = 'uuid-generator-theme';

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  mounted: false,
  setTheme: () => {},
});

const getSystemFallbackTheme = (): Theme => {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
};

const applyThemeToDom = (next: Theme) => {
  const root = document.documentElement;
  root.classList.remove('light', 'dark');
  root.classList.add(next);
  root.style.colorScheme = next;
};

export const ThemeProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    let saved: Theme | null = null;
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') {
        saved = stored;
      }
    } catch {
      // Ignore storage access errors
    }

    const initialTheme = saved ?? getSystemFallbackTheme();
    setThemeState(initialTheme);
    applyThemeToDom(initialTheme);
    setMounted(true);

    const media = window.matchMedia('(prefers-color-scheme: light)');
    const handleMediaChange = () => {
      try {
        const currentStored = window.localStorage.getItem(STORAGE_KEY);
        if (currentStored === 'light' || currentStored === 'dark') return;
      } catch {
        // Ignore storage access errors
      }
      const next = media.matches ? 'light' : 'dark';
      setThemeState(next);
      applyThemeToDom(next);
    };

    media.addEventListener('change', handleMediaChange);
    return () => media.removeEventListener('change', handleMediaChange);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
    applyThemeToDom(next);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, mounted, setTheme }}>
      {children}
      <Toaster
        position="bottom-right"
        theme={theme}
        closeButton
        toastOptions={{
          style: {
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-strong)',
            color: 'var(--text-primary)',
          },
        }}
      />
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
