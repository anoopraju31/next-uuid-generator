'use client';

import { useState, type FC } from 'react';
import { toast } from 'sonner';
import { CheckCircle2, XCircle, Clock, ClipboardPaste } from 'lucide-react';

import { inspectUuid, type UuidInspectionResult } from '../utils';

const SAMPLE_UUIDS = [
  { label: 'Sample v7', val: '018f6f59-7f52-70b9-9e8c-8f92bd33e210' },
  { label: 'Sample v4', val: 'a8098c1a-f86e-11da-bd1a-00112444be1e' },
  { label: 'Sample Nil', val: '00000000-0000-0000-0000-000000000000' },
];

const UuidInspector: FC = () => {
  const [inputVal, setInputVal] = useState<string>('018f6f59-7f52-70b9-9e8c-8f92bd33e210');

  const result: UuidInspectionResult = inspectUuid(inputVal);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInputVal(text.trim());
        toast.success('Pasted from clipboard');
      }
    } catch {
      toast.error('Unable to read clipboard. Please paste manually.');
    }
  };

  return (
    <section
      id="inspector-section"
      aria-labelledby="inspector-heading"
      className="w-full rounded-2xl border border-[#2b2a24] bg-[#161613] p-6 sm:p-8"
    >
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <h2 id="inspector-heading" className="text-xl font-semibold tracking-tight text-[#f4f2eb]">
          Validator &amp; Decoder
        </h2>
        <span className="text-xs text-[#8d897c]">Analyze version, variant &amp; timestamps</span>
      </div>

      {/* Input */}
      <div className="mt-6 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <label htmlFor="uuid-inspector-input" className="text-xs font-medium text-[#a8a496]">
            UUID or GUID string
          </label>
          <button
            type="button"
            onClick={handlePaste}
            aria-label="Paste UUID from clipboard"
            className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#f5c518] transition-colors hover:text-[#ffd43b]"
          >
            <ClipboardPaste aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Paste from clipboard</span>
          </button>
        </div>

        <input
          id="uuid-inspector-input"
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="e.g. 018f6f59-7f52-70b9-9e8c-8f92bd33e210 or {a8098c1a-...}"
          aria-label="UUID or GUID string to inspect and validate"
          className="w-full rounded-xl border border-[#3e3c32] bg-[#1d1c17] px-4 py-3.5 font-mono text-sm text-[#f4f2eb] placeholder:text-[#8d897c] focus:border-[#f5c518] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#f5c518] sm:text-base"
        />

        {/* Quick samples */}
        <div role="group" aria-label="Quick test sample UUIDs" className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-[#8d897c]">Samples:</span>
          {SAMPLE_UUIDS.map((sample) => (
            <button
              key={sample.label}
              type="button"
              aria-label={`Test with ${sample.label}: ${sample.val}`}
              onClick={() => setInputVal(sample.val)}
              className="cursor-pointer rounded-md border border-[#2b2a24] bg-[#12120f] px-2.5 py-1 text-xs text-[#a8a496] transition-colors hover:border-[#3e3c32] hover:text-[#f4f2eb]"
            >
              {sample.label}
            </button>
          ))}
        </div>
      </div>

      {/* Diagnostic output */}
      <div aria-live="polite" className="mt-7 border-t border-[#2b2a24] pt-6">
        {inputVal.trim() ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {result.isValid ? (
                  <>
                    <CheckCircle2 aria-hidden="true" className="h-4.5 w-4.5 text-[#34d399]" />
                    <span className="text-sm font-semibold text-[#34d399]">Valid RFC Compliant UUID</span>
                  </>
                ) : (
                  <>
                    <XCircle aria-hidden="true" className="h-4.5 w-4.5 text-[#f87171]" />
                    <span className="text-sm font-semibold text-[#f87171]">Invalid UUID Format</span>
                  </>
                )}
              </div>

              {result.isValid && (
                <span className="rounded-md border border-[#f5c518]/30 bg-[#f5c518]/10 px-2.5 py-1 font-mono text-xs font-medium text-[#f5c518]">
                  {result.versionName}
                </span>
              )}
            </div>

            {result.isValid ? (
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                  <span className="text-xs text-[#8d897c]">Version</span>
                  <p className="mt-1 text-sm font-medium text-[#f4f2eb]">{result.versionName}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#a8a496]">{result.explanation}</p>
                </div>

                <div>
                  <span className="text-xs text-[#8d897c]">Variant</span>
                  <p className="mt-1 text-sm font-medium text-[#f4f2eb]">{result.variant}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#a8a496]">
                    Defines the bit layout and encoding standard.
                  </p>
                </div>

                <div>
                  <span className="text-xs text-[#8d897c]">Embedded Timestamp</span>
                  {result.decodedTimestamp ? (
                    <>
                      <div className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[#f5c518] tabular-nums">
                        <Clock aria-hidden="true" className="h-4 w-4 shrink-0" />
                        <span>{result.relativeTime || 'Decoded'}</span>
                      </div>
                      <p className="mt-1.5 font-mono text-xs text-[#a8a496] tabular-nums">{result.decodedTimestamp}</p>
                    </>
                  ) : (
                    <p className="mt-1 text-xs leading-relaxed text-[#a8a496]">
                      Not applicable for {result.versionName}.
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <p className="mt-3 max-w-[65ch] text-xs leading-relaxed text-[#fca5a5]">
                {result.explanation} UUIDs must consist of 32 hexadecimal characters grouped into 8-4-4-4-12 segments.
              </p>
            )}
          </>
        ) : (
          <p className="text-xs text-[#8d897c]">
            Enter or paste a UUID above (with or without hyphens, braces, quotes, or URN prefix) to validate and decode
            its fields.
          </p>
        )}
      </div>
    </section>
  );
};

export default UuidInspector;
