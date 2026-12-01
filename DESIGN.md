---
name: UUID Generator
description: Fast, zero-latency, 100% client-side RFC 4122 and RFC 9562 UUID generator, bulk exporter, and timestamp decoder with adaptive Light and Dark themes.
colors:
  accent-yellow-light: "#eab308"
  accent-yellow-dark: "#f5c518"
  accent-yellow-hover-dark: "#ffd43b"
  accent-text-light: "#8f6500"
  accent-ink: "#11110e"
  bg-canvas-light: "#f7f5ef"
  bg-canvas-dark: "#0e0e0c"
  bg-inset-light: "#eae6da"
  bg-inset-dark: "#12120f"
  bg-surface-light: "#ffffff"
  bg-surface-dark: "#161613"
  bg-elevated-light: "#f2efe6"
  bg-elevated-dark: "#1d1c17"
  btn-secondary-bg-dark: "#22211b"
  btn-secondary-hover-light: "#e6e1d4"
  btn-secondary-hover-dark: "#2a2820"
  border-hairline-light: "#e2ddd0"
  border-hairline-dark: "#2b2a24"
  border-strong-light: "#cdc6b4"
  border-strong-dark: "#3e3c32"
  text-primary-light: "#161512"
  text-primary-dark: "#f4f2eb"
  text-secondary-light: "#545045"
  text-secondary-dark: "#a8a496"
  text-muted-light: "#696456"
  text-muted-dark: "#8d897c"
  semantic-success-light: "#047857"
  semantic-success-dark: "#34d399"
  btn-copied-ink-light: "#ffffff"
  btn-copied-ink-dark: "#091811"
  semantic-danger-light: "#b91c1c"
  semantic-danger-dark: "#f87171"
  semantic-danger-text-dark: "#fca5a5"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.11
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: "0em"
  mono-focal:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace"
    fontSize: "1.65rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.025em"
    fontFeature: "tnum"
  mono-data:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: "0em"
    fontFeature: "tnum"
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "28px"
  3xl: "32px"
  section: "56px"
  footer-gap: "64px"
components:
  button-primary:
    backgroundColor: "{colors.accent-yellow-dark}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.accent-yellow-hover-dark}"
  button-primary-copied:
    backgroundColor: "{colors.semantic-success-dark}"
    textColor: "{colors.btn-copied-ink-dark}"
  button-secondary:
    backgroundColor: "{colors.btn-secondary-bg-dark}"
    textColor: "{colors.text-primary-dark}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  button-secondary-hover:
    backgroundColor: "{colors.btn-secondary-hover-dark}"
  button-utility:
    backgroundColor: "{colors.bg-elevated-dark}"
    textColor: "{colors.text-secondary-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
  button-destructive:
    backgroundColor: "rgba(248, 113, 113, 0.1)"
    textColor: "{colors.semantic-danger-text-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
  theme-toggle:
    backgroundColor: "{colors.bg-inset-dark}"
    textColor: "{colors.text-secondary-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "2px"
  theme-toggle-active:
    backgroundColor: "{colors.accent-yellow-dark}"
    textColor: "{colors.accent-ink}"
    rounded: "{rounded.sm}"
    padding: "6px"
  tab-item:
    textColor: "{colors.text-secondary-dark}"
    typography: "{typography.body}"
    padding: "12px 14px"
  tab-item-active:
    textColor: "{colors.accent-yellow-dark}"
  card-panel:
    backgroundColor: "{colors.bg-surface-dark}"
    rounded: "{rounded.xl}"
    padding: "32px"
    width: "100%"
  readout-focal:
    backgroundColor: "{colors.bg-elevated-dark}"
    textColor: "{colors.text-primary-dark}"
    typography: "{typography.mono-focal}"
    rounded: "{rounded.lg}"
    padding: "24px"
  input-field:
    backgroundColor: "{colors.bg-elevated-dark}"
    textColor: "{colors.text-primary-dark}"
    typography: "{typography.mono-data}"
    rounded: "{rounded.lg}"
    padding: "14px 16px"
  chip-option:
    backgroundColor: "{colors.bg-inset-dark}"
    textColor: "{colors.text-secondary-dark}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  chip-option-active:
    backgroundColor: "rgba(245, 197, 24, 0.12)"
    textColor: "{colors.accent-yellow-dark}"
  uuid-row-item:
    backgroundColor: "{colors.bg-elevated-dark}"
    textColor: "{colors.text-primary-dark}"
    typography: "{typography.mono-data}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
---

# Design System: UUID Generator

## Overview

**Creative North Star: "The Obsidian & Warm Paper Workbench"**

UUID Generator is a focused, single-pane developer utility designed to sit comfortably beside either a dark-mode IDE or a sunlit daytime workspace. Driven by CSS custom properties across `:root` (Light) and `html.dark` (Dark) and controlled by a persistent `Light` / `Dark` header toggle—which follows `(prefers-color-scheme: light)` automatically until an explicit user selection is saved—the interface switches cleanly between four dedicated modes—Single, Bulk, Validate & Decode, and Standards—so only the active tool occupies the viewport.

The aesthetic rejects ambient blurs, pulsing status pills, multi-hue gradients, and uppercase eyebrow kickers in favor of warm-toned neutral surfaces (`#0e0e0c`–`#22211b` in Dark; `#f7f5ef`–`#ffffff` in Light), `1px` hairline dividers, and a single high-contrast signal yellow accent (`#f5c518` / `#eab308`, paired with `#8f6500` accessible accent text in Light mode). Every surface, browser scrollbar, selection highlight, text caret, toast notification, and focus indicator adapts seamlessly via CSS variables while keeping hexadecimal output legible and keyboard-first.

**Key Characteristics:**
- Adaptive warm obsidian (`html.dark`) and warm alabaster paper (`:root`) grounds anchored by one signal yellow action accent.
- System-aware `Light` / `Dark` theme toggle with pre-hydration DOM class injection (`uuid-generator-theme`), live `prefers-color-scheme` fallback, and `150ms` body theme transitions.
- Single-pane tabbed workbench architecture that isolates one workflow at a time.
- Zero drop shadows; hierarchy relies strictly on stepped surface tones and `1px` hairline rules.
- Tabular monospace output (`tabular-nums`) for jitter-free UUID scanning and bulk comparison.

## Colors

An adaptive warm-neutral palette defined entirely via CSS custom properties (`:root` Light and `html.dark` Dark), paired with a single signal yellow accent and mode-tuned semantic colors for validation and destructive actions.

### Primary
- **Signal Yellow (`--accent-yellow`)** — Dark `#f5c518`, Light `#eab308`: Primary action fills (`Copy UUID`, `Generate UUIDs`), active theme and segmented toggles, active version borders, active tab indicator bar, and browser `::selection` highlight.
- **Signal Yellow Hover (`--accent-yellow-hover`)** — Dark `#ffd43b`, Light `#f5c518`: Hover state for primary Signal Yellow action buttons.
- **Signal Ink (`--accent-ink`)** — `#11110e` (both themes): High-contrast dark ink paired on solid Signal Yellow buttons, active segmented pills, active theme toggle buttons, and text selection highlights.
- **Accessible Accent Text (`--accent-text`)** — Dark `#f5c518`, Light `#8f6500`: Active tab labels, selected version/enclosure labels, decoded timestamps, export icon accents, inline links (`Paste from clipboard`), caret color, and `:focus-visible` outlines/rings so text and focus indicators maintain WCAG AA contrast on both dark charcoal and warm paper.
- **Accent Soft Tint & Border (`--accent-soft-bg`, `--accent-border-soft`)**: `rgba(245, 197, 24, 0.12)` / `rgba(245, 197, 24, 0.35)` in Dark and `rgba(234, 179, 8, 0.14)` / `rgba(143, 101, 0, 0.35)` in Light for selected version cards, enclosure chips, version badges, bulk row hover borders, and anatomy highlights.

### Neutral
- **Canvas Ground (`--bg-canvas`)** — Dark `#0e0e0c`, Light `#f7f5ef`: Page body and site footer background.
- **Inset Well (`--bg-inset`)** — Dark `#12120f`, Light `#eae6da`: Recessed tracks inside `ThemeToggle` and segmented controls, unselected option chips, version selector cards, and empty-search states.
- **Workbench Surface (`--bg-surface`)** — Dark `#161613`, Light `#ffffff`: Primary surface for the active tool panel (`Single`, `Bulk`, `Validator`, `Standards`) and resting item copy buttons.
- **Elevated Surface (`--bg-elevated`)** — Dark `#1d1c17`, Light `#f2efe6`: Focal UUID readout well, text inputs, export buttons, bulk UUID row cards, anatomy segments, `<kbd>` hints, inline `<code>`, and `sonner` toast backgrounds.
- **Secondary Control (`--btn-secondary-bg`, `--btn-secondary-hover`)** — Dark `#22211b` -> `#2a2820`, Light `#f2efe6` -> `#e6e1d4`: Resting and hover fills for secondary outline-bordered buttons (`Regenerate`, `Copy All`).
- **Hairline Border (`--border-hairline`)** — Dark `#2b2a24`, Light `#e2ddd0`: Default `1px` structural borders for panels, tablist bottom rules, internal section dividers, and unselected chips.
- **Strong Border (`--border-strong`)** — Dark `#3e3c32`, Light `#cdc6b4`: Emphasized `1px` borders for text inputs, secondary buttons, `<kbd>` chips, toast notifications, hover borders, and link underlines.
- **Primary Text (`--text-primary`)** — Dark `#f4f2eb`, Light `#161512`: Headings, focal UUID readouts, active labels, and primary values.
- **Secondary Text (`--text-secondary`)** — Dark `#a8a496`, Light `#545045`: Descriptions, field labels, unselected controls, and footer attribution.
- **Muted Text (`--text-muted`)** — Dark `#8d897c`, Light `#696456`: Helper captions, shortcut hints, row indices, input placeholders, and metadata labels.

### Semantic
- **Validation Success (`--semantic-success`, `--btn-copied-bg`, `--btn-copied-ink`)** — Dark `#34d399` fill with `#091811` ink; Light `#047857` fill with `#ffffff` ink (`--semantic-success-soft` / `--semantic-success-border` for bulk copy confirmation tints): Valid RFC compliance state and `Copied` feedback.
- **Diagnostic Danger (`--semantic-danger`, `--semantic-danger-text`, `--semantic-danger-bg`, `--semantic-danger-border`)** — Dark `#f87171` icon/heading with `#fca5a5` copy over `10%` fill / `25%` border; Light `#b91c1c` icon/heading/copy over `8%` fill / `28%` border: Invalid UUID diagnostics and the destructive `Clear` batch button.

### Named Rules
**The Signal-Only Accent Rule.** Reserve Signal Yellow (`--accent-yellow` / `--accent-text`) strictly for primary actions, active states, decoded timestamps, focus rings, and selection—never apply secondary brand hues or decorative gradients.
**The Warm Neutral Grounding Rule.** Step every background and hairline through warm-tinted obsidian (`#0e0e0c`–`#2a2820`) in Dark mode and warm paper (`#f7f5ef`–`#ffffff`) in Light mode, consuming CSS variables everywhere rather than hardcoded hex values or cool grays.

## Typography

**Display Font:** System UI Sans (`-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`)
**Body Font:** System UI Sans (`-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`)
**Label/Mono Font:** System Monospace (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace`)

**Character:** Zero-overhead native system sans-serif gives instant rendering and crisp UI legibility, while system monospace with tabular figures turns every UUID readout, row index, and bit-anatomy block into an exact, scannable developer artifact.

### Hierarchy
- **Display** (`600` weight, `1.875rem` / `30px` on mobile scaling to `2.25rem` / `36px` at `sm`, `1.11` line-height, `-0.03em` tracking): Page title (`UUID Generator`) in the workbench header.
- **Headline** (`600` weight, `1.25rem` / `20px`, `1.4` line-height, `-0.025em` tracking): Active workspace panel titles (`Single UUID`, `Bulk Generator`, `Validator & Decoder`, `UUID Standards & Anatomy`).
- **Title** (`600` weight, `1rem` / `16px` or `0.875rem` / `14px`, `1.5` line-height): Subheadings within the `Standards` comparison and 128-bit anatomy section.
- **Body** (`400` weight, `0.875rem` / `14px`, `1.625` line-height, `1rem` / `16px` intro at `sm`): Workspace summary, reference prose (`65ch` max measure), and primary button copy (`600` weight).
- **Label** (`500` weight, `0.75rem` / `12px`, `1.33` line-height): Form labels, theme switcher labels, metadata headers, format pills, export buttons, sample chips, and footer attribution.
- **Mono Focal** (`600` weight, `1.25rem` to `1.65rem` / `26.4px`, `1.25` line-height, `-0.025em` tracking, `tabular-nums`): Focal click-to-copy UUID readout in the Single Generator.
- **Mono Data** (`400`–`500` weight, `0.75rem` / `12px`, `tabular-nums`; `0.6875rem` / `11px` for `<kbd>` hints, row indices, and bit-anatomy labels): Bulk UUID grid entries, decoded timestamps, inputs, inline `<code>`, and RFC notation.

### Named Rules
**The Tabular Numerals Rule.** Always pair dynamic hexadecimal UUIDs, row indices, preset counts, millisecond timings, and decoded timestamps with `tabular-nums` so live updates never cause horizontal layout shift.
**The Readable Line-Measure Rule.** Cap explanatory paragraphs and validation errors at `65ch–70ch` (`max-w-[65ch]` / `max-w-[70ch]`) so dense technical copy remains comfortable to scan.

## Layout

The page centers a single-column flex container (`max-w-4xl` / `896px`) inside a full-height viewport (`min-h-screen flex-col justify-between`), keeping the footer anchored at the bottom (`mt-16` / `64px` top spacing, `32px` vertical padding). Main horizontal padding steps cleanly from `16px` on mobile to `24px` at `sm` (`640px`), while vertical padding steps from `40px` to `56px` at `md` (`768px`).

The header pairs the `UUID Generator` title horizontally (`justify-between gap-4`) with the `ThemeToggle` control (`Light` | `Dark`), followed by the concise intro copy (`gap-2`). Below, the horizontal tab bar (`gap-6` above the active panel) keeps `Single`, `Bulk`, `Validate & Decode`, and right-aligned `Standards` (`sm:ml-auto`) on a single scrollable row (`flex-nowrap overflow-x-auto whitespace-nowrap`). Inside each panel (`p-6 sm:p-8` / `24px`–`32px`), subsections separate via `mt-7 border-t border-[var(--border-hairline)] pt-6` (`28px` margin, `1px` hairline, `24px` top padding). Responsive grids adapt from single-column stacks on mobile to `2`/`4` columns for version cards, `1`/`2`/`4` columns for single metadata, `1`/`2` columns for bulk controls, `1`/`2`/`3` columns for bulk UUID rows inside a `448px` (`max-h-112`) scrollable viewport, and `1`/`3` columns for validator diagnostics.

## Elevation & Depth

**This system uses zero box-shadows.** Depth and spatial separation are communicated strictly through stepped tonal layering via CSS custom properties—moving between Canvas (`--bg-canvas`), Inset (`--bg-inset`), Surface (`--bg-surface`), Elevated (`--bg-elevated`), and Secondary Control (`--btn-secondary-bg`)—paired with crisp `1px` hairline borders (`--border-hairline` resting, `--border-strong` emphasized).

Floating feedback is limited to theme-aware `sonner` toast notifications anchored at `bottom-right` using `var(--bg-elevated)`, `1px solid var(--border-strong)`, and `var(--text-primary)`. Custom scrollbars follow the same flat discipline across both Firefox (`scrollbar-width: thin`, `scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track)`) and WebKit (`6px` width/height, `var(--scrollbar-track)` track, `var(--scrollbar-thumb)` rounded thumb shifting to `var(--scrollbar-thumb-hover)` on hover).

### Named Rules
**The Flat Tonal Layering Rule.** Establish hierarchy solely by stepping background luminance across semantic surface variables and pairing containers with `1px` hairline strokes (`--border-hairline` or `--border-strong`)—never add drop shadows or blurred ambient glow layers.

## Shapes

Corners follow a concentric nested-radius hierarchy:
- **Outer Workspace Panels** (`16px` / `rounded-2xl`): Frames the active tool workspace (`--bg-surface`) with a `1px` `--border-hairline` stroke.
- **Focal & Input Wells** (`12px` / `rounded-xl`): Focal UUID readout box, validator text field, bulk primary submit button, empty search well, and scrollable list region.
- **Controls & Interactive Rows** (`8px` / `rounded-lg`): Action buttons, `ThemeToggle` outer track, version selector cards, preset buttons, segmented group tracks, bulk quantity/filter inputs, bulk UUID row cards, and anatomy bit blocks.
- **Compact Chips & Badges** (`6px` / `rounded-md`): `ThemeToggle` buttons, segmented toggle buttons, enclosure pills, sample chips, single-row copy icon buttons, and RFC version badges.
- **Inline Code & Keycaps** (`4px` / `rounded`): Shortcut `<kbd>` chips and inline `<code>` snippets.
- **Scrollbar Thumb** (`9999px` / `rounded-full`): Sole full-pill element in the system.

## Components

Controls combine flat `1px` borders, CSS-variable color adaptation, crisp state inversions, and subtle `150ms` transitions without ornamental chrome.

### Buttons
- **Shape:** Standard action buttons use slightly rounded corners (`8px` radius); the full-width bulk submit button matches well containers (`12px` radius); compact utility/destructive buttons use `8px` radius and `6px 10px` padding.
- **Primary:** Solid `var(--accent-yellow)` with `var(--accent-ink)`, `600` weight, `10px 16px` padding (`12px` vertical padding full-width on bulk submit).
- **Hover / Focus:** Transitions to `var(--accent-yellow-hover)` over `150ms` with `active:scale-[0.98]` (or `0.99` on full-width submit) and a `2px` `var(--accent-text)` `:focus-visible` outline (`2px` offset). On copy confirmation in Single mode, fills with `var(--btn-copied-bg)` and `var(--btn-copied-ink)`.
- **Secondary / Utility / Destructive:** Secondary buttons (`Regenerate`, `Copy All`) pair `var(--btn-secondary-bg)` with a `1px` `var(--border-strong)` border and `var(--text-primary)`, shifting to `var(--btn-secondary-hover)` on hover (`Regenerate` rotates its icon `180deg` over `200ms`). Export buttons (`TXT`, `JSON`, `CSV`) pair `var(--bg-elevated)` with `var(--border-hairline)` and `var(--accent-text)` icons. Destructive `Clear` uses `var(--semantic-danger-bg)`, `var(--semantic-danger-border)`, and `var(--semantic-danger-text)` (`hover:opacity-85`).

### Theme Switcher (`ThemeToggle`)
- **Style:** Recessed segmented 2-option icon toggle (`Light` | `Dark`) housed in an `8px`-rounded `var(--bg-inset)` track with `1px solid var(--border-hairline)` and `2px` (`p-0.5`) padding.
- **State:** Each icon-only button (`6px` radius, `6px` / `p-1.5` padding, `16px` Sun/Moon icon, `aria-label` and `title` preserved) shows `var(--text-secondary)` at rest, brightens to `var(--text-primary)` on hover, and activates post-mount to solid `var(--accent-yellow)` with `var(--accent-ink)`. If no preference is stored, the active theme follows `(prefers-color-scheme: light)` (`light` vs `dark` fallback).

### Chips
- **Style:** Enclosure pills, quick sample chips, and preset quantity buttons use `1px` `var(--border-hairline)` borders, `var(--bg-inset)` fills, `var(--text-secondary)` text, `6px` (`rounded-md`) or `8px` (`rounded-lg`) corners, and `4px 10px`–`8px 10px` padding.
- **State:** Active segmented toggles (`Hyphens`, `Casing`) and active preset counts invert to solid `var(--accent-yellow)` with `var(--accent-ink)` `600`-weight text; active enclosure pills and version cards use `var(--accent-yellow)` border with `var(--accent-soft-bg)` tint and `var(--accent-text)` / `var(--text-primary)` text.

### Cards / Containers
- **Corner Style:** `16px` (`rounded-2xl`) for top-level tool panels; `12px` (`rounded-xl`) for focal UUID output; `8px` (`rounded-lg`) for version cards and bulk UUID rows.
- **Background:** `var(--bg-surface)` outer panel stepping to `var(--bg-elevated)` for focal readouts and bulk rows, or `var(--bg-inset)` for unselected option cards.
- **Shadow Strategy:** None; flat tonal stepping only (see Elevation & Depth).
- **Border:** `1px solid var(--border-hairline)` resting; bulk rows shift to `var(--accent-border-soft)` on hover while turning the UUID text `var(--accent-text)`.
- **Internal Padding:** `24px`–`32px` (`p-6 sm:p-8`) on outer panels; `16px`–`24px` (`p-4 sm:p-6`) on focal readout; `10px 12px` on bulk rows.

### Inputs / Fields
- **Style:** `var(--bg-elevated)` background, `1px solid var(--border-strong)` border, `var(--text-primary)` monospace text (`var(--text-muted)` placeholder), `12px` radius (`14px 16px` padding) on the validator input and `8px` radius (`6px 12px` / `6px 12px 6px 32px` padding) on bulk quantity and search filter inputs.
- **Focus:** Shifts border to `var(--accent-text)` and pairs with a `1px` `var(--accent-text)` `:focus-visible` ring.
- **Error / Disabled:** Validation errors display inline beneath the validator hairline using `var(--semantic-danger)` status heading and `var(--semantic-danger-text)` explanatory copy rather than altering the input stroke.

### Navigation
- **Style:** Horizontally scrollable single-row tablist (`role="tablist"`, `flex-nowrap overflow-x-auto whitespace-nowrap`) anchored by a bottom `1px solid var(--border-hairline)` hairline. Each tab (`12px 10px` padding on mobile expanding to `12px 14px` at `sm`, `14px` / `500`-weight label, `16px` icon) transitions text color over `150ms`.
- **States:** Inactive tabs sit in `var(--text-secondary)` and brighten to `var(--text-primary)` on hover; the selected tab turns `var(--accent-text)` with a flush `2px` `var(--accent-yellow)` bottom indicator bar. Supports `ArrowLeft`, `ArrowRight`, `Home`, and `End` keyboard navigation; `Standards` aligns right on `sm` (`640px`+) via `sm:ml-auto`.

### 128-Bit UUID Anatomy Strip
A horizontally scrollable `8-4-4-4-12` flex strip (`gap-2`, `min-w-125`, `font-mono`, `12px`) inside `Standards` that illustrates bit allocation across five `8px`-rounded segments: `time_low (32b)` (`var(--accent-border-soft)` border, `var(--accent-soft-bg)` fill, `var(--accent-text)` hex) and `ver + time_hi` (`var(--accent-border-soft)` border, `var(--bg-elevated)` fill, `var(--accent-text)` hex) stand out against neutral `var(--bg-elevated)` / `var(--border-strong)` segments for `time_mid`, `variant + clock`, and `node / random`.

## Do's and Don'ts

### Do:
- **Do** isolate one primary workflow per tab (`Single`, `Bulk`, `Validate & Decode`, `Standards`) so the active tool stays visible without scrolling past stacked sections.
- **Do** enforce **The Signal-Only Accent Rule** by using `--accent-yellow` / `--accent-text` strictly for primary actions, active states, decoded timestamps, focus indicators, and selection.
- **Do** consume the `:root` / `html.dark` CSS custom properties across all components so `Light` and `Dark` theme switches stay consistent without hardcoded hex literals.
- **Do** apply `tabular-nums` and monospace stacks to every UUID, row number, quantity, timing readout, and decoded timestamp.
- **Do** convey depth with **The Flat Tonal Layering Rule** (`--bg-canvas` -> `--bg-inset` -> `--bg-surface` -> `--bg-elevated` -> `--btn-secondary-bg`) and `1px` `--border-hairline` / `--border-strong` strokes.
- **Do** maintain clear `var(--accent-text)` `:focus-visible` indicators (`2px` outline on interactive controls/regions, `1px` ring + border shift on text inputs) and render pre-hydration `—` placeholders to prevent layout shift.

### Don't:
- **Don't** hardcode theme hex values in TSX components; define mode pairs under `:root` and `html.dark` in `app/globals.css`.
- **Don't** add drop shadows, frosted glass backdrops, ambient blurs, or pulsing hero badges to cards or buttons.
- **Don't** introduce secondary brand accents, AI-purple hues, or gradient text treatments.
- **Don't** suppress `:focus-visible` outlines (`focus:outline-none`) without providing an explicit `var(--accent-text)` `focus-visible:ring-*` indicator.
- **Don't** place uppercase eyebrow kickers above section titles or expand scope beyond RFC 4122 / RFC 9562 UUID workflows.
