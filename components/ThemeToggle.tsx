'use client';

import { type FC } from 'react';
import { Sun, Moon } from 'lucide-react';

import { useTheme, type Theme } from './ThemeProvider';

const THEME_OPTIONS: { id: Theme; label: string; icon: typeof Sun }[] = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
];

const ThemeToggle: FC = () => {
  const { theme, mounted, setTheme } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme"
      className="inline-flex shrink-0 items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-inset)] p-0.5"
    >
      {THEME_OPTIONS.map((opt) => {
        const Icon = opt.icon;
        const isActive = mounted && theme === opt.id;
        return (
          <button
            key={opt.id}
            id={`btn-theme-${opt.id}`}
            type="button"
            onClick={() => setTheme(opt.id)}
            aria-pressed={isActive}
            aria-label={`${opt.label} theme`}
            title={`${opt.label} theme`}
            className={`flex cursor-pointer items-center justify-center rounded-md p-1.5 transition-colors duration-150 ${
              isActive
                ? 'bg-[var(--accent-yellow)] text-[var(--accent-ink)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Icon aria-hidden="true" className="h-4 w-4" />
          </button>
        );
      })}
    </div>
  );
};

export default ThemeToggle;
