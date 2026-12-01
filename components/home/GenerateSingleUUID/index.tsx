'use client';

import { useEffect, useState, useCallback, type FC } from 'react';
import { toast } from 'sonner';
import { Copy, Check, RefreshCw, Clock } from 'lucide-react';

import {
  generateRawUuid,
  formatUuidString,
  inspectUuid,
  type UuidVersion,
  type CaseType,
  type EnclosureType,
  type FormatOptions,
} from '../utils';

const VERSION_OPTIONS: { id: UuidVersion; label: string; desc: string }[] = [
  { id: 'v4', label: 'UUID v4', desc: 'Random (122-bit)' },
  { id: 'v7', label: 'UUID v7', desc: 'Time-ordered · RFC 9562' },
  { id: 'v1', label: 'UUID v1', desc: 'Gregorian & MAC' },
  { id: 'nil', label: 'Nil UUID', desc: 'All zeros' },
];

const ENCLOSURE_OPTIONS: { id: EnclosureType; label: string }[] = [
  { id: 'none', label: 'None' },
  { id: 'braces', label: '{...}' },
  { id: 'quotes', label: '"..."' },
  { id: 'single-quotes', label: "'...'" },
  { id: 'urn', label: 'urn:uuid:' },
];

const GenerateSingleUUID: FC = () => {
  const [selectedVersion, setSelectedVersion] = useState<UuidVersion>('v4');
  const [rawUuid, setRawUuid] = useState<string>('');
  const [hasHyphens, setHasHyphens] = useState<boolean>(true);
  const [caseType, setCaseType] = useState<CaseType>('lower');
  const [enclosure, setEnclosure] = useState<EnclosureType>('none');
  const [copied, setCopied] = useState<boolean>(false);
  const [isRotating, setIsRotating] = useState<boolean>(false);

  const formatOptions: FormatOptions = {
    hasHyphens,
    caseType,
    enclosure,
  };

  const formattedValue = formatUuidString(rawUuid, formatOptions);
  const inspection = inspectUuid(rawUuid);

  const handleGenerate = useCallback(
    (versionToUse: UuidVersion = selectedVersion) => {
      setIsRotating(true);
      const newRaw = generateRawUuid(versionToUse);
      setRawUuid(newRaw);
      setTimeout(() => setIsRotating(false), 250);
    },
    [selectedVersion],
  );

  const handleCopy = useCallback(async () => {
    if (!formattedValue) return;
    try {
      await navigator.clipboard.writeText(formattedValue);
      setCopied(true);
      toast.success('UUID copied to clipboard', { duration: 2000 });
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('Failed to copy!', err);
      toast.error('Failed to copy to clipboard');
    }
  }, [formattedValue]);

  useEffect(() => {
    setRawUuid(generateRawUuid('v4'));
  }, []);

  // Keyboard shortcut: Space or 'r' generates, 'c' copies (when not focused on an input or button)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest('input, textarea, select, button, [role="button"], [role="tab"]') ||
        target.isContentEditable
      ) {
        return;
      }

      if (e.code === 'Space' || e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        handleGenerate();
      } else if ((e.key === 'c' || e.key === 'C') && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        handleCopy();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleGenerate, handleCopy]);

  const handleVersionChange = (newVer: UuidVersion) => {
    setSelectedVersion(newVer);
    handleGenerate(newVer);
  };

  return (
    <section
      id="single-uuid-section"
      aria-labelledby="single-uuid-heading"
      className="w-full rounded-2xl border border-[#2b2a24] bg-[#161613] p-6 sm:p-8"
    >
      {/* Section Header */}
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <h2 id="single-uuid-heading" className="text-xl font-semibold tracking-tight text-[#f4f2eb]">
          Single UUID
        </h2>

        <div className="hidden items-center gap-2 text-xs text-[#8d897c] lg:flex">
          <span>Shortcuts:</span>
          <kbd className="rounded border border-[#3e3c32] bg-[#1d1c17] px-1.5 py-0.5 font-mono text-[11px] text-[#f4f2eb]">
            Space
          </kbd>
          <span>new</span>
          <span aria-hidden="true" className="text-[#3e3c32]">
            ·
          </span>
          <kbd className="rounded border border-[#3e3c32] bg-[#1d1c17] px-1.5 py-0.5 font-mono text-[11px] text-[#f4f2eb]">
            C
          </kbd>
          <span>copy</span>
        </div>
      </div>

      {/* Focal UUID Output */}
      <div className="mt-6 flex flex-col items-stretch justify-between gap-4 rounded-xl border border-[#2b2a24] bg-[#1d1c17] p-4 sm:p-6 lg:flex-row lg:items-center">
        <div
          role="button"
          tabIndex={0}
          onClick={handleCopy}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleCopy();
            }
          }}
          aria-label="Generated UUID. Click or press Enter to copy to clipboard"
          title="Click or press Enter to copy"
          className="flex-1 cursor-pointer overflow-x-auto py-1 font-mono text-xl font-semibold tracking-tight text-[#f4f2eb] tabular-nums transition-colors select-all hover:text-[#f5c518] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c518] sm:text-2xl md:text-[1.65rem]"
        >
          <span aria-live="polite" className="break-all">
            {formattedValue || 'Generating...'}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            id="btn-copy-single-uuid"
            type="button"
            onClick={handleCopy}
            aria-label={copied ? 'UUID copied to clipboard' : 'Copy UUID to clipboard'}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 active:scale-[0.98] ${
              copied
                ? 'bg-[#34d399] text-[#091811]'
                : 'bg-[#f5c518] text-[#11110e] hover:bg-[#ffd43b]'
            }`}
          >
            {copied ? (
              <Check aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Copy aria-hidden="true" className="h-4 w-4" />
            )}
            <span>{copied ? 'Copied' : 'Copy UUID'}</span>
          </button>

          <button
            id="btn-refresh-single-uuid"
            type="button"
            onClick={() => handleGenerate()}
            aria-label="Regenerate UUID (Shortcut: Space or R)"
            title="Generate another UUID (Space or R)"
            className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#3e3c32] bg-[#22211b] px-4 py-2.5 text-sm font-medium text-[#f4f2eb] transition-colors duration-150 hover:border-[#595547] hover:bg-[#2a2820] active:scale-[0.98]"
          >
            <RefreshCw
              aria-hidden="true"
              className={`h-4 w-4 transition-transform duration-200 ${isRotating ? 'rotate-180' : ''}`}
            />
            <span>Regenerate</span>
          </button>
        </div>
      </div>

      {/* Version Selector */}
      <div className="mt-7">
        <span id="version-label-single" className="text-xs font-medium text-[#a8a496]">
          Version
        </span>
        <div
          role="group"
          aria-labelledby="version-label-single"
          className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
        >
          {VERSION_OPTIONS.map((opt) => {
            const isSelected = selectedVersion === opt.id;
            return (
              <button
                key={opt.id}
                id={`btn-version-${opt.id}`}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${opt.label}: ${opt.desc}`}
                onClick={() => handleVersionChange(opt.id)}
                className={`flex cursor-pointer flex-col items-start rounded-lg border px-3.5 py-3 text-left transition-colors duration-150 ${
                  isSelected
                    ? 'border-[#f5c518] bg-[#f5c518]/10 text-[#f4f2eb]'
                    : 'border-[#2b2a24] bg-[#12120f] text-[#a8a496] hover:border-[#3e3c32] hover:text-[#f4f2eb]'
                }`}
              >
                <span className={`text-sm font-semibold ${isSelected ? 'text-[#f5c518]' : 'text-[#f4f2eb]'}`}>
                  {opt.label}
                </span>
                <span className="mt-0.5 text-xs text-[#a8a496]">{opt.desc}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Format Controls */}
      <div className="mt-7 border-t border-[#2b2a24] pt-6">
        <span id="single-format-options-title" className="text-xs font-medium text-[#a8a496]">
          Formatting
        </span>

        <div
          role="group"
          aria-labelledby="single-format-options-title"
          className="mt-3 flex flex-wrap items-center gap-x-8 gap-y-4"
        >
          {/* Hyphens */}
          <div className="flex items-center gap-2.5">
            <span id="hyphen-label-single" className="text-xs text-[#a8a496]">
              Hyphens
            </span>
            <div
              role="group"
              aria-labelledby="hyphen-label-single"
              className="inline-flex rounded-lg border border-[#2b2a24] bg-[#12120f] p-0.5"
            >
              <button
                type="button"
                onClick={() => setHasHyphens(true)}
                aria-pressed={hasHyphens}
                aria-label="Include hyphens in UUID"
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  hasHyphens ? 'bg-[#f5c518] font-semibold text-[#11110e]' : 'text-[#a8a496] hover:text-[#f4f2eb]'
                }`}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setHasHyphens(false)}
                aria-pressed={!hasHyphens}
                aria-label="Remove hyphens from UUID"
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  !hasHyphens ? 'bg-[#f5c518] font-semibold text-[#11110e]' : 'text-[#a8a496] hover:text-[#f4f2eb]'
                }`}
              >
                No
              </button>
            </div>
          </div>

          {/* Casing */}
          <div className="flex items-center gap-2.5">
            <span id="casing-label-single" className="text-xs text-[#a8a496]">
              Casing
            </span>
            <div
              role="group"
              aria-labelledby="casing-label-single"
              className="inline-flex rounded-lg border border-[#2b2a24] bg-[#12120f] p-0.5"
            >
              <button
                type="button"
                onClick={() => setCaseType('lower')}
                aria-pressed={caseType === 'lower'}
                aria-label="Lowercase hexadecimal format"
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  caseType === 'lower'
                    ? 'bg-[#f5c518] font-semibold text-[#11110e]'
                    : 'text-[#a8a496] hover:text-[#f4f2eb]'
                }`}
              >
                lower
              </button>
              <button
                type="button"
                onClick={() => setCaseType('upper')}
                aria-pressed={caseType === 'upper'}
                aria-label="Uppercase hexadecimal format"
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  caseType === 'upper'
                    ? 'bg-[#f5c518] font-semibold text-[#11110e]'
                    : 'text-[#a8a496] hover:text-[#f4f2eb]'
                }`}
              >
                UPPER
              </button>
            </div>
          </div>

          {/* Enclosure */}
          <div className="flex items-center gap-2.5">
            <span id="enclosure-label-single" className="text-xs text-[#a8a496]">
              Enclosure
            </span>
            <div role="group" aria-labelledby="enclosure-label-single" className="flex flex-wrap items-center gap-1.5">
              {ENCLOSURE_OPTIONS.map((enc) => (
                <button
                  key={enc.id}
                  type="button"
                  onClick={() => setEnclosure(enc.id)}
                  aria-pressed={enclosure === enc.id}
                  aria-label={`Enclosure format: ${enc.label}`}
                  className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                    enclosure === enc.id
                      ? 'border-[#f5c518] bg-[#f5c518]/15 text-[#f5c518]'
                      : 'border-[#2b2a24] bg-[#12120f] text-[#a8a496] hover:border-[#3e3c32] hover:text-[#f4f2eb]'
                  }`}
                >
                  {enc.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Flat Metadata Strip */}
      <div className="mt-7 border-t border-[#2b2a24] pt-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="text-xs text-[#8d897c]">Specification</span>
            <p className="mt-1 text-sm font-medium text-[#f4f2eb]">
              {inspection.isValid ? inspection.versionName : '—'}
            </p>
          </div>

          <div>
            <span className="text-xs text-[#8d897c]">Variant</span>
            <p className="mt-1 text-sm font-medium text-[#f4f2eb]">
              {inspection.isValid ? inspection.variant : '—'}
            </p>
          </div>

          <div>
            <span className="text-xs text-[#8d897c]">Entropy / Nature</span>
            <p className="mt-1 text-sm font-medium text-[#f4f2eb] tabular-nums">
              {!inspection.isValid
                ? '—'
                : inspection.entropyBits
                  ? `${inspection.entropyBits} random bits`
                  : inspection.version === 0
                    ? 'Null constant'
                    : 'Time-based'}
            </p>
          </div>

          <div>
            <span className="text-xs text-[#8d897c]">
              {inspection.isValid && inspection.decodedTimestamp
                ? 'Embedded Timestamp'
                : inspection.isValid && inspection.version === 0
                  ? 'Uniqueness'
                  : 'Collision Odds'}
            </span>
            <p
              className="mt-1 truncate text-sm font-medium text-[#f5c518] tabular-nums"
              title={
                inspection.isValid
                  ? inspection.decodedTimestamp ||
                    (inspection.version === 0 ? 'Constant (all zeros)' : '1 in 5.3 × 10³⁶')
                  : undefined
              }
            >
              {!inspection.isValid ? (
                '—'
              ) : inspection.decodedTimestamp ? (
                <span className="inline-flex items-center gap-1.5">
                  <Clock aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{inspection.relativeTime || inspection.decodedTimestamp}</span>
                </span>
              ) : inspection.version === 0 ? (
                'Constant (all zeros)'
              ) : (
                '~1 in 5.3 × 10³⁶'
              )}
            </p>
          </div>
        </div>

        <p className="mt-4 max-w-[70ch] text-xs leading-relaxed text-[#a8a496]">
          {inspection.isValid ? inspection.explanation : 'Generating local UUID metadata...'}
        </p>
      </div>
    </section>
  );
};

export default GenerateSingleUUID;
