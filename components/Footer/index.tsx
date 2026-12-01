import { type FC } from 'react';
import { Heart } from 'lucide-react';

const Footer: FC = () => {
  return (
    <footer className="mt-16 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-8 sm:px-6 md:px-8">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 text-xs text-[var(--text-secondary)] sm:flex-row">
        <div className="flex items-center gap-1.5">
          <span>Crafted with</span>
          <Heart aria-hidden="true" className="inline h-3.5 w-3.5 fill-[var(--accent-yellow)] text-[var(--accent-text)]" />
          <span>by</span>
          <a
            href="https://anoopraju.xyz/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Anoop Raju's website (opens in a new tab)"
            className="font-medium text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-text)] hover:decoration-[var(--accent-text)]"
          >
            Anoop Raju
          </a>
        </div>

        <nav aria-label="Author links" className="flex items-center gap-5">
          <a
            href="https://github.com/anoopraju31"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Anoop Raju on GitHub (opens in a new tab)"
            className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-text)] hover:decoration-[var(--accent-text)]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
            <span>GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/anoop-raju/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Anoop Raju on LinkedIn (opens in a new tab)"
            className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent-text)] hover:decoration-[var(--accent-text)]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            <span>LinkedIn</span>
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
