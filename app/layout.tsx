import type { Metadata } from 'next';
import type { FC, ReactNode } from 'react';

import Footer from '@/components/Footer';
import { ThemeProvider } from '@/components/ThemeProvider';

import './globals.css';

export const metadata: Metadata = {
  title: 'UUID Generator — Fast, Secure Online UUID v4 & v7 Tool',
  description:
    'Free online Universal Unique Identifier (UUID) generator. Generate cryptographically secure v4 (random) and modern v7 (time-ordered) UUIDs individually or in bulk with formatting, validation, and inspection.',
  keywords: ['UUID generator', 'UUID v4', 'UUID v7', 'GUID generator', 'online UUID', 'bulk UUID generator'],
};

const THEME_INIT_SCRIPT = `(() => {
  try {
    const stored = localStorage.getItem('uuid-generator-theme');
    const theme =
      stored === 'light' || stored === 'dark'
        ? stored
        : window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
          ? 'light'
          : 'dark';
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    root.style.colorScheme = theme;
  } catch (e) {}
})();`;

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

const RootLayout: FC<RootLayoutProps> = ({ children }) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col justify-between bg-[var(--bg-canvas)] text-[var(--text-primary)] antialiased selection:bg-[var(--accent-yellow)] selection:text-[var(--accent-ink)]">
        <ThemeProvider>
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
};

export default RootLayout;
