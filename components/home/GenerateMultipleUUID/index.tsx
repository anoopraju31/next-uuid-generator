'use client';

import { useState, useMemo, type FormEvent, type FC } from 'react';
import { toast } from 'sonner';
import { Copy, Check, Download, FileCode, FileSpreadsheet, Trash2, Search } from 'lucide-react';

import UuidContainer from './UuidContainer';
import {
  generateRawUuid,
  formatUuidString,
  type UuidVersion,
  type CaseType,
  type EnclosureType,
  type FormatOptions,
} from '../utils';

const PRESET_COUNTS = [5, 10, 25, 50, 100];

const VERSION_OPTIONS: { id: UuidVersion; label: string }[] = [
  { id: 'v4', label: 'UUID v4 (Random)' },
  { id: 'v7', label: 'UUID v7 (Time-ordered)' },
  { id: 'v1', label: 'UUID v1 (Timestamp)' },
];

const ENCLOSURE_OPTIONS: { id: EnclosureType; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'braces', label: '{...}' },
  { id: 'quotes', label: '"..."' },
  { id: 'single-quotes', label: "'...'" },
  { id: 'urn', label: 'urn:uuid:' },
];

const GenerateMultipleUUID: FC = () => {
  const [count, setCount] = useState<number>(10);
  const [selectedVersion, setSelectedVersion] = useState<UuidVersion>('v4');
  const [hasHyphens, setHasHyphens] = useState<boolean>(true);
  const [caseType, setCaseType] = useState<CaseType>('lower');
  const [enclosure, setEnclosure] = useState<EnclosureType>('none');

  const [rawUuids, setRawUuids] = useState<string[]>([]);
  const [copiedIndices, setCopiedIndices] = useState<Set<number>>(new Set());
  const [copiedAll, setCopiedAll] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [generationTimeMs, setGenerationTimeMs] = useState<number | null>(null);

  const formattedUuids = useMemo(() => {
    const formatOptions: FormatOptions = {
      hasHyphens,
      caseType,
      enclosure,
    };
    return rawUuids.map((raw) => formatUuidString(raw, formatOptions));
  }, [rawUuids, hasHyphens, caseType, enclosure]);

  const filteredIndices = useMemo(() => {
    if (!searchQuery.trim()) return undefined;
    const query = searchQuery.toLowerCase();
    const indices: number[] = [];
    formattedUuids.forEach((uuid, idx) => {
      if (uuid.toLowerCase().includes(query)) {
        indices.push(idx);
      }
    });
    return indices;
  }, [formattedUuids, searchQuery]);

  const handleCopySingle = async (index: number) => {
    try {
      const textToCopy = formattedUuids[index];
      if (!textToCopy) return;
      await navigator.clipboard.writeText(textToCopy);
      setCopiedIndices((prev) => new Set(prev).add(index));
      toast.success(`Copied UUID #${index + 1}`);
      setTimeout(() => {
        setCopiedIndices((prev) => {
          const next = new Set(prev);
          next.delete(index);
          return next;
        });
      }, 1500);
    } catch (err) {
      console.error('Failed to copy!', err);
      toast.error('Failed to copy');
    }
  };

  const handleCopyAll = async () => {
    if (!formattedUuids.length) return;
    try {
      const allText = formattedUuids.join('\n');
      await navigator.clipboard.writeText(allText);
      setCopiedAll(true);
      toast.success(`Copied all ${formattedUuids.length} UUIDs to clipboard`);
      setTimeout(() => setCopiedAll(false), 2000);
    } catch (err) {
      console.error('Failed to copy all!', err);
      toast.error('Failed to copy all UUIDs');
    }
  };

  const handleGenerate = (e?: FormEvent) => {
    if (e) e.preventDefault();

    if (count <= 0 || count > 500) {
      toast.error('Please enter a quantity between 1 and 500');
      return;
    }

    const t0 = performance.now();
    const newItems: string[] = [];
    for (let i = 0; i < count; i++) {
      newItems.push(generateRawUuid(selectedVersion));
    }
    const t1 = performance.now();

    setRawUuids(newItems);
    setCopiedIndices(new Set());
    setGenerationTimeMs(Number((t1 - t0).toFixed(2)));
    toast.success(`Generated ${count} UUIDs`);
  };

  const handleDownloadTxt = () => {
    if (!formattedUuids.length) return;
    const blob = new Blob([formattedUuids.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `uuids-${selectedVersion}-${formattedUuids.length}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Downloaded .txt file');
  };

  const handleDownloadJson = () => {
    if (!formattedUuids.length) return;
    const blob = new Blob([JSON.stringify(formattedUuids, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `uuids-${selectedVersion}-${formattedUuids.length}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Downloaded .json file');
  };

  const handleDownloadCsv = () => {
    if (!formattedUuids.length) return;
    const csvContent = 'index,uuid\n' + formattedUuids.map((u, i) => `${i + 1},"${u}"`).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `uuids-${selectedVersion}-${formattedUuids.length}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Downloaded .csv file');
  };

  const handleClear = () => {
    setRawUuids([]);
    setSearchQuery('');
    setGenerationTimeMs(null);
    toast.info('Cleared generated list');
  };

  return (
    <section
      id="bulk-uuid-section"
      aria-labelledby="bulk-uuid-heading"
      className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8"
    >
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <h2 id="bulk-uuid-heading" className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          Bulk Generator
        </h2>
        <span className="text-xs text-[var(--text-muted)]">Generate 1 to 500 at once</span>
      </div>

      {/* Controls */}
      <form onSubmit={handleGenerate} className="mt-6 flex flex-col gap-7">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Version */}
          <div>
            <span id="bulk-version-label" className="text-xs font-medium text-[var(--text-secondary)]">
              Version
            </span>
            <div role="group" aria-labelledby="bulk-version-label" className="mt-2.5 grid grid-cols-3 gap-2">
              {VERSION_OPTIONS.map((ver) => {
                const isSelected = selectedVersion === ver.id;
                return (
                  <button
                    key={ver.id}
                    id={`btn-bulk-version-${ver.id}`}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={ver.label}
                    onClick={() => setSelectedVersion(ver.id)}
                    className={`cursor-pointer rounded-lg border px-2.5 py-2.5 text-center text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-[var(--accent-yellow)] bg-[var(--accent-soft-bg)] font-semibold text-[var(--accent-text)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {ver.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity */}
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="count-input" className="text-xs font-medium text-[var(--text-secondary)]">
                Quantity (1–500)
              </label>
              <span className="font-mono text-xs font-semibold text-[var(--accent-text)] tabular-nums">
                {count} UUIDs
              </span>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <div role="group" aria-label="Preset quantities" className="flex items-center gap-1.5">
                {PRESET_COUNTS.map((preset) => (
                  <button
                    key={preset}
                    id={`btn-preset-${preset}`}
                    type="button"
                    aria-pressed={count === preset}
                    aria-label={`Generate ${preset} UUIDs`}
                    onClick={() => setCount(preset)}
                    className={`cursor-pointer rounded-lg border px-2.5 py-2 font-mono text-xs font-medium tabular-nums transition-colors ${
                      count === preset
                        ? 'border-[var(--accent-yellow)] bg-[var(--accent-yellow)] font-semibold text-[var(--accent-ink)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <input
                id="count-input"
                type="number"
                min={1}
                max={500}
                value={count || ''}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === '') {
                    setCount(0);
                    return;
                  }
                  setCount(Math.min(500, Math.max(1, Number(val))));
                }}
                placeholder="Count"
                aria-label="Quantity of UUIDs to generate (between 1 and 500)"
                className="w-20 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-center font-mono text-sm font-semibold text-[var(--text-primary)] tabular-nums placeholder:text-[var(--text-muted)] focus:border-[var(--accent-text)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-text)]"
              />
            </div>
          </div>
        </div>

        {/* Formatting Row */}
        <div className="border-t border-[var(--border-hairline)] pt-6">
          <span id="bulk-format-options-title" className="text-xs font-medium text-[var(--text-secondary)]">
            Formatting
          </span>

          <div
            role="group"
            aria-labelledby="bulk-format-options-title"
            className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            {/* Hyphens */}
            <div className="flex items-center gap-2.5">
              <span id="hyphen-label-bulk" className="text-xs text-[var(--text-secondary)]">
                Hyphens
              </span>
              <div
                role="group"
                aria-labelledby="hyphen-label-bulk"
                className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-inset)] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setHasHyphens(true)}
                  aria-pressed={hasHyphens}
                  aria-label="Include hyphens in bulk UUIDs"
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    hasHyphens
                      ? 'bg-[var(--accent-yellow)] font-semibold text-[var(--accent-ink)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setHasHyphens(false)}
                  aria-pressed={!hasHyphens}
                  aria-label="Remove hyphens from bulk UUIDs"
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    !hasHyphens
                      ? 'bg-[var(--accent-yellow)] font-semibold text-[var(--accent-ink)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  No
                </button>
              </div>
            </div>

            {/* Casing */}
            <div className="flex items-center gap-2.5">
              <span id="casing-label-bulk" className="text-xs text-[var(--text-secondary)]">
                Casing
              </span>
              <div
                role="group"
                aria-labelledby="casing-label-bulk"
                className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-inset)] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setCaseType('lower')}
                  aria-pressed={caseType === 'lower'}
                  aria-label="Lowercase format"
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    caseType === 'lower'
                      ? 'bg-[var(--accent-yellow)] font-semibold text-[var(--accent-ink)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  lower
                </button>
                <button
                  type="button"
                  onClick={() => setCaseType('upper')}
                  aria-pressed={caseType === 'upper'}
                  aria-label="Uppercase format"
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    caseType === 'upper'
                      ? 'bg-[var(--accent-yellow)] font-semibold text-[var(--accent-ink)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  UPPER
                </button>
              </div>
            </div>

            {/* Enclosure */}
            <div className="flex items-center gap-2.5">
              <span id="enclosure-label-bulk" className="text-xs text-[var(--text-secondary)]">
                Enclosure
              </span>
              <div role="group" aria-labelledby="enclosure-label-bulk" className="flex flex-wrap items-center gap-1.5">
                {ENCLOSURE_OPTIONS.map((enc) => (
                  <button
                    key={enc.id}
                    type="button"
                    onClick={() => setEnclosure(enc.id)}
                    aria-pressed={enclosure === enc.id}
                    aria-label={`Enclosure format: ${enc.label}`}
                    className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                      enclosure === enc.id
                        ? 'border-[var(--accent-yellow)] bg-[var(--accent-soft-bg)] text-[var(--accent-text)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-inset)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {enc.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Primary Submit */}
        <div>
          <button
            id="btn-generate-bulk-uuids"
            type="submit"
            aria-label={`Generate ${count} ${selectedVersion.toUpperCase()} UUIDs`}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent-yellow)] py-3 text-sm font-semibold text-[var(--accent-ink)] transition-colors duration-150 hover:bg-[var(--accent-yellow-hover)] active:scale-[0.99] sm:text-base"
          >
            <span>
              Generate {count} {selectedVersion.toUpperCase()} UUIDs
            </span>
          </button>
        </div>
      </form>

      {/* Results Section or Calm Empty Prompt */}
      {formattedUuids.length > 0 ? (
        <div className="mt-8 border-t border-[var(--border-hairline)] pt-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-[var(--accent-text)] tabular-nums">
                {formattedUuids.length} generated
              </span>
              {generationTimeMs !== null && (
                <span className="text-xs text-[var(--text-muted)] tabular-nums">
                  in <span className="font-mono text-[var(--text-secondary)]">{generationTimeMs}ms</span>
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
                />
                <input
                  id="filter-uuids-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter UUIDs..."
                  aria-label="Filter generated UUIDs list"
                  className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-1.5 pr-3 pl-8 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-text)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-text)]"
                />
              </div>

              <button
                id="btn-copy-all-uuids"
                type="button"
                onClick={handleCopyAll}
                aria-label={copiedAll ? 'All UUIDs copied to clipboard' : 'Copy all UUIDs to clipboard'}
                className={`flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  copiedAll
                    ? 'border-[var(--semantic-success-border)] bg-[var(--semantic-success-soft)] text-[var(--semantic-success)]'
                    : 'border-[var(--border-strong)] bg-[var(--btn-secondary-bg)] text-[var(--text-primary)] hover:bg-[var(--btn-secondary-hover)]'
                }`}
              >
                {copiedAll ? (
                  <Check aria-hidden="true" className="h-3.5 w-3.5" />
                ) : (
                  <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                )}
                <span>{copiedAll ? 'Copied' : 'Copy All'}</span>
              </button>

              <button
                id="btn-download-txt"
                type="button"
                onClick={handleDownloadTxt}
                aria-label="Download generated UUIDs as TXT file"
                title="Download as .txt"
                className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Download aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                <span>TXT</span>
              </button>

              <button
                id="btn-download-json"
                type="button"
                onClick={handleDownloadJson}
                aria-label="Download generated UUIDs as JSON file"
                title="Download as JSON array"
                className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <FileCode aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                <span>JSON</span>
              </button>

              <button
                id="btn-download-csv"
                type="button"
                onClick={handleDownloadCsv}
                aria-label="Download generated UUIDs as CSV file"
                title="Download as CSV"
                className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <FileSpreadsheet aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-text)]" />
                <span>CSV</span>
              </button>

              <button
                id="btn-clear-uuids"
                type="button"
                onClick={handleClear}
                aria-label="Clear all generated UUIDs"
                title="Clear list"
                className="flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--semantic-danger-border)] bg-[var(--semantic-danger-bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--semantic-danger-text)] transition-colors hover:opacity-85"
              >
                <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          <div className="mt-5">
            <UuidContainer
              uuids={formattedUuids}
              copiedIndices={copiedIndices}
              handleCopy={handleCopySingle}
              filteredIndices={filteredIndices}
            />
          </div>
        </div>
      ) : (
        <div className="mt-7 border-t border-[var(--border-hairline)] pt-6 text-center text-xs text-[var(--text-muted)]">
          Select a version and quantity above, then generate a batch to copy or export as TXT, JSON, or CSV.
        </div>
      )}
    </section>
  );
};

export default GenerateMultipleUUID;
