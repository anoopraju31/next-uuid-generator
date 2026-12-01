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
      <div className="flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#3e3c32] bg-[#12120f] py-10 text-center">
        <p className="text-sm font-medium text-[#f4f2eb]">No UUIDs match your search filter.</p>
        <p className="mt-1 text-xs text-[#a8a496]">Try clearing or adjusting the search term above.</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div
        tabIndex={0}
        role="region"
        aria-label="Generated UUIDs list"
        className="max-h-112 overflow-y-auto rounded-xl pr-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c518]"
      >
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {displayIndices.map((origIndex) => {
            const uuid = uuids[origIndex];
            const isCopied = copiedIndices.has(origIndex);

            return (
              <div
                key={`${origIndex}-${uuid}`}
                className="group flex items-center justify-between gap-2.5 rounded-lg border border-[#2b2a24] bg-[#1d1c17] px-3 py-2.5 transition-colors duration-150 hover:border-[#f5c518]/50"
              >
                <span className="shrink-0 font-mono text-[11px] font-medium text-[#8d897c] tabular-nums">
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
                  className="flex-1 cursor-pointer truncate font-mono text-xs text-[#f4f2eb] transition-colors select-all group-hover:text-[#f5c518] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#f5c518]"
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
                      ? 'border-[#34d399]/50 bg-[#34d399]/15 text-[#34d399]'
                      : 'border-[#2b2a24] bg-[#161613] text-[#a8a496] hover:border-[#3e3c32] hover:text-[#f4f2eb]'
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
