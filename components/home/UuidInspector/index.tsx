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
      className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8"
    >
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <h2 id="inspector-heading" className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          Validator &amp; Decoder
        </h2>
        <span className="text-xs text-[var(--text-muted)]">Analyze version, variant &amp; timestamps</span>
      </div>

      {/* Input */}
      <div className="mt-6 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <label htmlFor="uuid-inspector-input" className="text-xs font-medium text-[var(--text-secondary)]">
            UUID or GUID string
          </label>
          <button
            type="button"
            onClick={handlePaste}
            aria-label="Paste UUID from clipboard"
            className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[var(--accent-text)] transition-colors hover:underline"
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
          className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3.5 font-mono text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-text)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-text)] sm:text-base"
        />

        {/* Quick samples */}
        <div role="group" aria-label="Quick test sample UUIDs" className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-[var(--text-muted)]">Samples:</span>
          {SAMPLE_UUIDS.map((sample) => (
            <button
              key={sample.label}
              type="button"
              aria-label={`Test with ${sample.label}: ${sample.val}`}
              onClick={() => setInputVal(sample.val)}
              className="cursor-pointer rounded-md border border-[var(--border-hairline)] bg-[var(--bg-inset)] px-2.5 py-1 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              {sample.label}
            </button>
          ))}
        </div>
      </div>

      {/* Diagnostic output */}
      <div aria-live="polite" className="mt-7 border-t border-[var(--border-hairline)] pt-6">
        {inputVal.trim() ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {result.isValid ? (
                  <>
                    <CheckCircle2 aria-hidden="true" className="h-4.5 w-4.5 text-[var(--semantic-success)]" />
                    <span className="text-sm font-semibold text-[var(--semantic-success)]">
                      Valid RFC Compliant UUID
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle aria-hidden="true" className="h-4.5 w-4.5 text-[var(--semantic-danger)]" />
                    <span className="text-sm font-semibold text-[var(--semantic-danger)]">Invalid UUID Format</span>
                  </>
                )}
              </div>

              {result.isValid && (
                <span className="rounded-md border border-[var(--accent-border-soft)] bg-[var(--accent-soft-bg)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent-text)]">
                  {result.versionName}
                </span>
              )}
            </div>

            {result.isValid ? (
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                  <span className="text-xs text-[var(--text-muted)]">Version</span>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">{result.versionName}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">{result.explanation}</p>
                </div>

                <div>
                  <span className="text-xs text-[var(--text-muted)]">Variant</span>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">{result.variant}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    Defines the bit layout and encoding standard.
                  </p>
                </div>

                <div>
                  <span className="text-xs text-[var(--text-muted)]">Embedded Timestamp</span>
                  {result.decodedTimestamp ? (
                    <>
                      <div className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[var(--accent-text)] tabular-nums">
                        <Clock aria-hidden="true" className="h-4 w-4 shrink-0" />
                        <span>{result.relativeTime || 'Decoded'}</span>
                      </div>
                      <p className="mt-1.5 font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                        {result.decodedTimestamp}
                      </p>
                    </>
                  ) : (
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      Not applicable for {result.versionName}.
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <p className="mt-3 max-w-[65ch] text-xs leading-relaxed text-[var(--semantic-danger-text)]">
                {result.explanation} UUIDs must consist of 32 hexadecimal characters grouped into 8-4-4-4-12 segments.
              </p>
            )}
          </>
        ) : (
          <p className="text-xs text-[var(--text-muted)]">
            Enter or paste a UUID above (with or without hyphens, braces, quotes, or URN prefix) to validate and decode
            its fields.
          </p>
        )}
      </div>
    </section>
  );
};

export default UuidInspector;
