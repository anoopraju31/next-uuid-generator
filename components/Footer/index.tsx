import { type FC } from 'react';
import { Heart } from 'lucide-react';

const Footer: FC = () => {
  return (
    <footer className="mt-16 border-t border-[#2b2a24] bg-[#0e0e0c] px-4 py-8 sm:px-6 md:px-8">
      <div className="mx-auto flex max-w-4xl items-center justify-center text-xs text-[#a8a496]">
        <div className="flex items-center gap-1.5">
          <span>Crafted with</span>
          <Heart aria-hidden="true" className="inline h-3.5 w-3.5 fill-[#f5c518] text-[#f5c518]" />
          <span>by</span>
          <a
            href="https://anoopraju.xyz/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Anoop Raju's website (opens in a new tab)"
            className="font-medium text-[#f4f2eb] underline decoration-[#3e3c32] underline-offset-4 transition-colors hover:text-[#f5c518] hover:decoration-[#f5c518]"
          >
            Anoop Raju
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
