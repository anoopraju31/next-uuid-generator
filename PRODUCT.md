# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Software and database engineers generating UUID v4 and v7 identifiers, creating bulk test fixtures, and validating or decoding UUID timestamps and metadata directly in the browser.

## Product Purpose

Provide a fast, zero-latency, 100% client-side web utility for generating, formatting, bulk-exporting, validating, and inspecting RFC 4122 and RFC 9562 UUIDs without server dependencies, accounts, or tracking.

## Positioning

Combines strict 100% client-side privacy (no server calls, telemetry, or tracking) with first-class RFC 9562 UUID v7 support and timestamp decoding, delivered through a keyboard-first, zero-latency developer workflow with instant shortcuts and live formatting toggles.

## Operating Context

- Single-page browser utility used during active development, database schema design, test-data seeding, and ID debugging.
- Keyboard-driven quick workflow in the single generator (`Space` or `R` to generate, `C` to copy when focus is outside text inputs).
- Clipboard copy/paste workflows and file downloads (`.txt`, `.json`, `.csv`) for seeding scripts and QA fixtures.
- Built-in RFC 4122 / RFC 9562 reference section comparing UUID v4 and v7 and illustrating 128-bit (`8-4-4-4-12`) anatomy.

## Capabilities and Constraints

- **Single UUID Generator**: Generates UUID v4 (random), v7 (Unix epoch time-ordered, RFC 9562), v1 (Gregorian timestamp and MAC), and Nil UUID (`00000000-0000-0000-0000-000000000000`) with live toggles for hyphens, casing (`lower`/`upper`), and enclosures (`none`, `{...}`, `"..."`, `'...'`, `urn:uuid:...`), plus inline metadata (version, entropy bits, decoded timestamp).
- **Bulk UUID Generator**: Generates 1 to 500 UUIDs (`v4`, `v7`, `v1`) with quick presets (`5`, `10`, `25`, `50`, `100`), instant dynamic reformatting without regeneration, substring filtering, single-item or copy-all clipboard actions, and `.txt`, `.json`, and `.csv` downloads.
- **UUID Validator & Decoder**: Normalizes enclosures and unhyphenated 32-character hex strings, validates RFC 4122 / RFC 9562 conformance, detects version (`v1`, `v3`, `v4`, `v5`, `v7`, `Nil`) and variant, decodes v7 and v1 timestamps, and provides quick sample chips and clipboard paste.
- **Technical & Scope Constraints**: 100% client-side execution with zero backend APIs, zero analytics or tracking, no user accounts, and no ads. Scope stays strictly focused on standard UUIDs rather than unrelated identifier formats (such as ULID or NanoID).

## Brand Commitments

- **Product Identity**: "UUID Generator" (`next-uuid-generator`), positioning itself around RFC 4122 & RFC 9562 compliance and 100% client-side operation.
- **Attribution**: Preserve the footer credit to Anoop Raju linking to `https://anoopraju.xyz/`.
- **Privacy Truth**: Maintain zero-tracking, client-side-only execution so privacy claims remain strictly accurate.

## Evidence on Hand

- Working Next.js single-page application in `app/page.tsx` and `components/home/` implementing Single UUID Generator (`GenerateSingleUUID`), Bulk UUID Generator (`GenerateMultipleUUID`), UUID Validator & Decoder (`UuidInspector`), UUID Standards & Specifications (`UuidReference`), and `Footer`.
- No customer testimonials, user counts, press quotes, or external benchmarks exist in the repository; future work must not fabricate them.

## Product Principles

1. **Zero-latency local execution**: Every generation, format transformation, search filter, and inspection runs instantaneously in the browser without network round-trips.
2. **Privacy by architecture**: Keep all UUID generation and inspection strictly client-side with zero telemetry, tracking, or data collection.
3. **Keyboard-first developer ergonomics**: Favor instant shortcuts, live reformatting, and ready-to-paste/export outputs over multi-step configuration friction.
4. **Focused single-page UUID craft**: Keep the utility cohesive and uncluttered around standard RFC 4122 / RFC 9562 UUID workflows.

## Accessibility & Inclusion

Target strict WCAG AA compliance with full keyboard navigation and screen-reader parity across all interactive generators, format toggles, bulk lists, validators, and reference visualizers.

