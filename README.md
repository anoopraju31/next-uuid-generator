# Next UUID Generator

A fast, 100% client-side Next.js workbench for generating, formatting, bulk-exporting, validating, and decoding RFC 4122 and RFC 9562 UUIDs directly in your browser.

No backend requests, no user accounts, and no analytics or tracking—every UUID is generated and inspected locally using Web Crypto (`crypto.getRandomValues` via `uuid`).

## Features

### Single UUID Generator
- **Supported versions:** `UUID v4` (122-bit random), `UUID v7` (Unix epoch time-ordered, RFC 9562), `UUID v1` (Gregorian timestamp & MAC), and `Nil UUID` (`00000000-0000-0000-0000-000000000000`).
- **Live formatting:** Toggle hyphens (`Yes` / `No`), hexadecimal casing (`lower` / `UPPER`), and enclosures (`None`, `{...}`, `"..."`, `'...'`, `urn:uuid:`) without regenerating.
- **Inline metadata:** Displays specification, variant, entropy/nature, collision odds or uniqueness, and decoded timestamps for `v7` and `v1`.
- **Keyboard shortcuts:** Press `Space` or `R` to generate a new UUID, and `C` to copy (when focus is outside inputs and buttons).

### Bulk Generator
- **Batch sizing:** Generate `1` to `500` UUIDs (`v4`, `v7`, or `v1`) with quick presets (`5`, `10`, `25`, `50`, `100`) and generation time readout in milliseconds.
- **Dynamic reformatting & filtering:** Switch hyphens, casing, or enclosures on an existing batch instantly, and filter items by substring.
- **Copy & export:** Copy individual entries, copy the full list, or download directly as `.txt`, `.json`, or `.csv`.

### Validator & Decoder
- **Flexible normalization:** Accepts standard hyphenated UUIDs as well as unhyphenated 32-character hex strings and `{...}`, `"..."`, `'...'`, or `urn:uuid:` wrapped values.
- **Diagnostics:** Validates RFC 4122 / RFC 9562 structure, detects version (`v1`, `v3`, `v4`, `v5`, `v7`, `Nil`) and variant (`NCS`, `RFC 4122 / RFC 9562`, `Microsoft GUID`, `Reserved`), and extracts embedded `v7` / `v1` UTC and relative timestamps.
- **Quick testing:** Includes one-click sample UUIDs (`v7`, `v4`, `Nil`) and clipboard paste support.

### Standards & Anatomy
- Side-by-side comparison of **UUID v4** (RFC 4122) and **UUID v7** (RFC 9562), including database B-Tree indexing behavior.
- Visual breakdown of the 128-bit `8-4-4-4-12` UUID structure.

### Theme & Accessibility
- **System-aware Light / Dark theme:** Automatically selects Light or Dark based on the OS `prefers-color-scheme` setting (defaulting to Dark if none) with a zero-FOUC initialization script and an icon-only header toggle (`Light` / `Dark`) persisted in `localStorage`.
- **Keyboard & screen-reader friendly:** Arrow-key navigable `tablist`, `aria-pressed` toggles, `aria-live` diagnostic/output regions, and WCAG AA contrast across both themes.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, Turbopack), [React 19](https://react.dev/), [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with CSS custom properties for Light & Dark themes
- **Utilities & UI:** [`uuid`](https://github.com/uuidjs/uuid) (`^11.1.0`), [`lucide-react`](https://lucide.dev/), [`sonner`](https://sonner.emilkowal.ski/)
- **Formatting:** [Prettier](https://prettier.io/) with `prettier-plugin-tailwindcss`

## Getting Started

### Prerequisites
- Node.js 20+ and `npm`

### Installation & Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run format` | Format files with Prettier |

## Project Structure

```text
├── app/
│   ├── globals.css                 # Theme tokens (:root light & html.dark) and browser surface styles
│   ├── layout.tsx                  # Root layout, metadata, zero-FOUC theme init script, ThemeProvider, Footer
│   └── page.tsx                    # Home page entry
└── components/
    ├── ThemeProvider.tsx           # System/Light/Dark theme state, media listener, and Sonner Toaster
    ├── ThemeToggle.tsx             # Header Light/Dark icon toggle
    ├── Footer/
    │   └── index.tsx               # Author attribution and social links
    └── home/
        ├── index.tsx               # Header and keyboard-navigable workspace tabs
        ├── utils.ts                # UUID generation, formatting, validation, and timestamp decoding
        ├── GenerateSingleUUID/     # Single UUID generator, format controls, and metadata strip
        ├── GenerateMultipleUUID/   # Bulk generator, filter/export bar, and UuidContainer grid
        ├── UuidInspector/          # UUID validator and timestamp/variant decoder
        └── UuidReference/          # RFC 4122 / 9562 reference and 128-bit anatomy visualizer
```

## Author

Crafted by **Anoop Raju** — [Website](https://anoopraju.xyz/) · [GitHub](https://github.com/anoopraju31) · [LinkedIn](https://www.linkedin.com/in/anoop-raju/)
