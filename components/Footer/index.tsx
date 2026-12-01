import { type FC } from 'react';
import { Heart } from 'lucide-react';

const Footer: FC = () => {
  return (
    <footer className="mt-16 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-8 sm:px-6 md:px-8">
      <div className="mx-auto flex max-w-4xl items-center justify-center text-xs text-[var(--text-secondary)]">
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
      </div>
    </footer>
  );
};

export default Footer;
