import { type FC } from 'react';

const UuidReference: FC = () => {
  return (
    <section
      id="specs-section"
      aria-labelledby="specs-heading"
      className="w-full rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8"
    >
      <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <h2 id="specs-heading" className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          UUID Standards &amp; Anatomy
        </h2>
        <span className="text-xs text-[var(--text-muted)]">RFC 4122 &amp; RFC 9562</span>
      </div>

      {/* v4 vs v7 */}
      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-[var(--text-primary)]">UUID v4 — Cryptographically Random</h3>
            <span className="font-mono text-xs text-[var(--text-secondary)]">RFC 4122</span>
          </div>
          <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)]">
            Uses 122 bits of pseudo-random entropy via{' '}
            <code className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono text-xs text-[var(--text-primary)]">
              crypto.getRandomValues
            </code>
            . Reaching a 50% chance of a single collision requires generating 1 billion UUIDs every second for 85 years.
          </p>
          <div className="mt-4 space-y-1 border-t border-[var(--border-hairline)] pt-3 font-mono text-xs text-[var(--text-secondary)]">
            <div>Space: 5.3 × 10³⁶ possible identifiers</div>
            <div>
              Format: <span className="text-[var(--text-primary)]">xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-[var(--accent-text)]">UUID v7 — Unix Epoch Time-Ordered</h3>
            <span className="font-mono text-xs text-[var(--accent-text)]">RFC 9562</span>
          </div>
          <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-[var(--text-secondary)]">
            Embeds a 48-bit millisecond Unix timestamp in the most significant bits followed by 74 random bits. Values
            sort chronologically, reducing B-Tree index fragmentation in PostgreSQL, MySQL, and SQLite.
          </p>
          <div className="mt-4 space-y-1 border-t border-[var(--border-hairline)] pt-3 font-mono text-xs text-[var(--text-secondary)]">
            <div>Index behavior: monotonically increasing</div>
            <div>Precision: extractable millisecond creation timestamp</div>
          </div>
        </div>
      </div>

      {/* 128-Bit Anatomy */}
      <div className="mt-8 border-t border-[var(--border-hairline)] pt-6">
        <h3 className="text-sm font-semibold text-[var(--text-primary)]">Anatomy of a 128-Bit UUID</h3>
        <p className="mt-1 max-w-[65ch] text-xs leading-relaxed text-[var(--text-secondary)]">
          Structured into five hexadecimal segments separated by hyphens (8-4-4-4-12 characters):
        </p>

        <div
          tabIndex={0}
          role="region"
          aria-label="Anatomy of a Standard 128-Bit UUID visualizer"
          className="mt-4 overflow-x-auto rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-text)]"
        >
          <div className="flex min-w-125 items-stretch gap-2 font-mono text-xs">
            <div className="flex-1 rounded-lg border border-[var(--accent-border-soft)] bg-[var(--accent-soft-bg)] p-3 text-center">
              <div className="font-semibold text-[var(--accent-text)]">018f6f59</div>
              <div className="mt-1 text-[11px] text-[var(--text-secondary)]">time_low (32b)</div>
            </div>
            <div className="w-24 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 text-center">
              <div className="font-semibold text-[var(--text-primary)]">7f52</div>
              <div className="mt-1 text-[11px] text-[var(--text-secondary)]">time_mid (16b)</div>
            </div>
            <div className="w-28 rounded-lg border border-[var(--accent-border-soft)] bg-[var(--bg-elevated)] p-3 text-center">
              <div className="font-semibold text-[var(--accent-text)]">70b9</div>
              <div className="mt-1 text-[11px] text-[var(--text-secondary)]">ver + time_hi</div>
            </div>
            <div className="w-28 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 text-center">
              <div className="font-semibold text-[var(--text-primary)]">9e8c</div>
              <div className="mt-1 text-[11px] text-[var(--text-secondary)]">variant + clock</div>
            </div>
            <div className="flex-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 text-center">
              <div className="font-semibold text-[var(--text-primary)]">8f92bd33e210</div>
              <div className="mt-1 text-[11px] text-[var(--text-secondary)]">node / random (48b)</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UuidReference;
