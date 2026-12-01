import { type FC } from 'react';
import { Copy, Check } from 'lucide-react';

type Props = {
  uuids: string[];
  copiedIndices: Set<number>;
  handleCopy: (index: number) => void;
  filteredIndices?: number[];
};

const UuidContainer: FC<Props> = ({ uuids, copiedIndices, handleCopy, filteredIndices }) => {
  if (!uuids.length) return null;

  const displayIndices = filteredIndices !== undefined ? filteredIndices : uuids.map((_, i) => i);

  if (displayIndices.length === 0) {
    return (
      <div className="flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-inset)] py-10 text-center">
        <p className="text-sm font-medium text-[var(--text-primary)]">No UUIDs match your search filter.</p>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">Try clearing or adjusting the search term above.</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div
        tabIndex={0}
        role="region"
        aria-label="Generated UUIDs list"
        className="max-h-112 overflow-y-auto rounded-xl pr-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)]"
      >
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {displayIndices.map((origIndex) => {
            const uuid = uuids[origIndex];
            const isCopied = copiedIndices.has(origIndex);

            return (
              <div
                key={`${origIndex}-${uuid}`}
                className="group flex items-center justify-between gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2.5 transition-colors duration-150 hover:border-[var(--accent-border-soft)]"
              >
                <span className="shrink-0 font-mono text-[11px] font-medium text-[var(--text-muted)] tabular-nums">
                  {String(origIndex + 1).padStart(2, '0')}
                </span>

                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => handleCopy(origIndex)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCopy(origIndex);
                    }
                  }}
                  aria-label={`UUID #${origIndex + 1}: ${uuid}. Click or press Enter to copy`}
                  title="Click or press Enter to copy"
                  className="flex-1 cursor-pointer truncate font-mono text-xs text-[var(--text-primary)] transition-colors select-all group-hover:text-[var(--accent-text)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-text)]"
                >
                  {uuid}
                </div>

                <button
                  id={`btn-copy-item-${origIndex}`}
                  type="button"
                  onClick={() => handleCopy(origIndex)}
                  aria-label={isCopied ? `UUID #${origIndex + 1} copied` : `Copy UUID #${origIndex + 1} to clipboard`}
                  title={`Copy UUID #${origIndex + 1}`}
                  className={`flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-colors duration-150 ${
                    isCopied
                      ? 'border-[var(--semantic-success-border)] bg-[var(--semantic-success-soft)] text-[var(--semantic-success)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isCopied ? (
                    <Check aria-hidden="true" className="h-3.5 w-3.5" />
                  ) : (
                    <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default UuidContainer;
