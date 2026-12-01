---
name: UUID Generator
description: Fast, zero-latency, 100% client-side RFC 4122 and RFC 9562 UUID generator, bulk exporter, and timestamp decoder.
colors:
  accent-yellow: "#f5c518"
  accent-yellow-hover: "#ffd43b"
  accent-ink: "#11110e"
  bg-canvas: "#0e0e0c"
  bg-recessed: "#12120f"
  bg-surface: "#161613"
  bg-elevated: "#1d1c17"
  bg-control: "#22211b"
  bg-control-hover: "#2a2820"
  border-hairline: "#2b2a24"
  border-strong: "#3e3c32"
  border-control-hover: "#595547"
  text-primary: "#f4f2eb"
  text-secondary: "#a8a496"
  text-muted: "#8d897c"
  semantic-success: "#34d399"
  semantic-success-ink: "#091811"
  semantic-error: "#f87171"
  semantic-error-soft: "#fca5a5"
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
    backgroundColor: "{colors.accent-yellow}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.accent-yellow-hover}"
  button-primary-copied:
    backgroundColor: "{colors.semantic-success}"
    textColor: "{colors.semantic-success-ink}"
  button-secondary:
    backgroundColor: "{colors.bg-control}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  button-secondary-hover:
    backgroundColor: "{colors.bg-control-hover}"
  button-utility:
    backgroundColor: "{colors.bg-elevated}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
  button-destructive:
    backgroundColor: "rgba(248, 113, 113, 0.1)"
    textColor: "{colors.semantic-error-soft}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
  tab-item:
    textColor: "{colors.text-secondary}"
    typography: "{typography.body}"
    padding: "12px 14px"
  tab-item-active:
    textColor: "{colors.accent-yellow}"
  card-panel:
    backgroundColor: "{colors.bg-surface}"
    rounded: "{rounded.xl}"
    padding: "32px"
    width: "100%"
  readout-focal:
    backgroundColor: "{colors.bg-elevated}"
    textColor: "{colors.text-primary}"
    typography: "{typography.mono-focal}"
    rounded: "{rounded.lg}"
    padding: "24px"
  input-field:
    backgroundColor: "{colors.bg-elevated}"
    textColor: "{colors.text-primary}"
    typography: "{typography.mono-data}"
    rounded: "{rounded.lg}"
    padding: "14px 16px"
  chip-option:
    backgroundColor: "{colors.bg-recessed}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
  chip-option-active:
    backgroundColor: "rgba(245, 197, 24, 0.15)"
    textColor: "{colors.accent-yellow}"
  uuid-row-item:
    backgroundColor: "{colors.bg-elevated}"
    textColor: "{colors.text-primary}"
    typography: "{typography.mono-data}"
    rounded: "{rounded.md}"
    padding: "10px 12px"
---

# Design System: UUID Generator

## Overview

**Creative North Star: "The Obsidian Workbench"**

UUID Generator is a focused, single-pane developer utility built to sit comfortably beside a dark-mode IDE or terminal. Rather than stacking multiple dense boxes or decorative marketing chrome on a single page, the interface switches cleanly between four dedicated modes—Single, Bulk, Validate & Decode, and Standards—so only the active tool occupies the viewport.

The aesthetic rejects ambient blurs, pulsing status pills, multi-hue gradients, and uppercase eyebrow kickers in favor of calm warm-charcoal surfaces, `1px` hairline dividers, and a single high-contrast signal yellow accent. Every surface, browser scrollbar, selection highlight, text caret, and focus indicator adheres to the same obsidian-and-yellow material language while keeping hexadecimal output legible and keyboard-first.

**Key Characteristics:**
- Warm obsidian-charcoal grounds paired with one unmistakable signal yellow action accent.
- Single-pane tabbed workbench architecture that isolates one workflow at a time.
- Zero drop shadows; hierarchy relies strictly on stepped charcoal tones and `1px` hairline rules.
- Tabular monospace output (`tabular-nums`) for jitter-free UUID scanning and bulk comparison.
- Consistent `2px` signal yellow focus rings and keyboard-shortcut parity (`Space`, `R`, `C`, arrow tabs).

## Colors

A quiet, warm-charcoal neutral scale anchored by a single high-visibility signal yellow accent and restrained semantic colors strictly for validation and destructive actions.

### Primary
- **Signal Yellow** (`#f5c518`): Primary action buttons (`Copy UUID`, `Generate UUIDs`), active workbench tab indicator, selected toggles and version cards, decoded timestamps, browser text selection, caret color, and keyboard focus outlines.
- **Signal Yellow Hover** (`#ffd43b`): Hover state for primary Signal Yellow buttons and inline action links (`Paste from clipboard`).
- **Signal Ink** (`#11110e`): High-contrast dark ink paired on solid Signal Yellow buttons, active segmented pills, active bulk presets, and text selection highlights.

### Neutral
- **Obsidian Canvas** (`#0e0e0c`): Deepest background ground for the page body and site footer.
- **Charcoal Well** (`#12120f`): Recessed background inside segmented control tracks, unselected option chips, version selector cards, and empty-search states.
- **Workbench Surface** (`#161613`): Primary background for the active tool panel (`Single`, `Bulk`, `Validator`, `Standards`) and resting item copy buttons.
- **Elevated Slate** (`#1d1c17`): Raised interior containers including the focal UUID readout, text inputs, export buttons, bulk UUID row cards, anatomy segments, `<kbd>` hints, and toast notifications.
- **Interactive Control** (`#22211b`): Resting background for secondary outline-bordered action buttons (`Regenerate`, `Copy All`).
- **Interactive Control Hover** (`#2a2820`): Hover background for secondary action buttons.
- **Hairline Border** (`#2b2a24`): Default `1px` structural borders for panels, tablist bottom rules, internal section dividers, and unselected chips.
- **Strong Border** (`#3e3c32`): Emphasized `1px` borders for text inputs, secondary buttons, `<kbd>` chips, toast notifications, hover borders, and link underlines.
- **Control Hover Border** (`#595547`): Hover border tint on secondary action buttons.
- **Warm Bone** (`#f4f2eb`): Primary readable text for headings, focal UUID readouts, active labels, and primary values.
- **Warm Stone** (`#a8a496`): Secondary text for descriptions, field labels, unselected controls, and footer attribution.
- **Muted Stone** (`#8d897c`): Quiet captions, keyboard shortcut hints, row indices, input placeholders, and metadata labels.

### Semantic
- **Validation Emerald** (`#34d399`): Used exclusively for valid RFC compliance confirmation and `Copied` feedback states (solid fill on single copy confirmation, `15%` tint on bulk copy confirmations).
- **Emerald Ink** (`#091811`): Dark text paired over solid Validation Emerald on the single-UUID copied button.
- **Diagnostic Coral** (`#f87171`): Validation error icon/heading and the `10%`–`25%` tinted `Clear` destructive action button.
- **Soft Coral** (`#fca5a5`): Body explanation text on invalid UUID input and label text on the destructive `Clear` button.

### Named Rules
**The Signal-Only Accent Rule.** Reserve Signal Yellow (`#f5c518`) strictly for primary actions, active states, decoded timestamps, focus rings, and selection—never apply secondary brand hues or decorative gradients.
**The Warm Charcoal Grounding Rule.** Step every background and hairline through warm-tinted obsidian tones (`#0e0e0c` to `#2a2820`) rather than cool slate or pure black so dark-mode contrast stays calm beside an IDE.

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
- **Label** (`500` weight, `0.75rem` / `12px`, `1.33` line-height): Form labels, metadata headers, format pills, export buttons, sample chips, and footer credits.
- **Mono Focal** (`600` weight, `1.25rem` to `1.65rem` / `26.4px`, `1.25` line-height, `-0.025em` tracking, `tabular-nums`): Focal click-to-copy UUID readout in the Single Generator.
- **Mono Data** (`400`–`500` weight, `0.75rem` / `12px`, `tabular-nums`; `0.6875rem` / `11px` for `<kbd>` hints, row indices, and bit-anatomy labels): Bulk UUID grid entries, decoded timestamps, inputs, inline `<code>`, and RFC notation.

### Named Rules
**The Tabular Numerals Rule.** Always pair dynamic hexadecimal UUIDs, row indices, preset counts, millisecond timings, and decoded timestamps with `tabular-nums` so live updates never cause horizontal layout shift.
**The Readable Line-Measure Rule.** Cap explanatory paragraphs and validation errors at `65ch–70ch` (`max-w-[65ch]` / `max-w-[70ch]`) so dense technical copy remains comfortable to scan.

## Layout

The page centers a single-column flex container (`max-w-4xl` / `896px`) inside a full-height viewport (`min-h-screen flex-col justify-between`), keeping the footer anchored at the bottom (`mt-16` / `64px` top spacing, `32px` vertical padding). Main horizontal padding steps cleanly from `16px` on mobile to `24px` at `sm` (`640px`), while vertical padding steps from `40px` to `56px` at `md` (`768px`).

A compact header (`gap-2`) leads into the horizontal tab bar (`gap-6` above the active panel), where the three primary operate tabs (`Single`, `Bulk`, `Validate & Decode`) sit left-aligned and `Standards` separates cleanly to the right edge at `sm` (`sm:ml-auto`). Inside each panel (`p-6 sm:p-8` / `24px`–`32px`), subsections separate via `mt-7 border-t border-[#2b2a24] pt-6` (`28px` margin, `1px` hairline, `24px` top padding). Responsive grids adapt from single-column stacks on mobile to `2`/`4` columns for version cards, `1`/`2`/`4` columns for single metadata, `1`/`2` columns for bulk controls, `1`/`2`/`3` columns for bulk UUID rows inside a `448px` (`max-h-112`) scrollable viewport, and `1`/`3` columns for validator diagnostics.

## Elevation & Depth

**This system uses zero box-shadows.** Depth and spatial separation are communicated strictly through stepped warm-charcoal tonal layering—rising from Obsidian Canvas (`#0e0e0c`) through Charcoal Well (`#12120f`), Workbench Surface (`#161613`), and Elevated Slate (`#1d1c17`) to Interactive Control (`#22211b`)—paired with crisp `1px` hairline borders (`#2b2a24` resting, `#3e3c32` emphasized).

Floating feedback is limited to dark-themed `sonner` toast notifications anchored at `bottom-right` using Elevated Slate (`#1d1c17`) and a `1px` Strong Border (`#3e3c32`). Custom WebKit scrollbars follow the same flat surface discipline (`6px` width/height, `#141411` track, `#3a382e` rounded thumb shifting to `#c9a112` on hover).

### Named Rules
**The Flat Tonal Layering Rule.** Establish hierarchy solely by stepping background luminance and pairing containers with `1px` hairline strokes (`#2b2a24` or `#3e3c32`)—never add drop shadows or blurred ambient glow layers.

## Shapes

Corners follow a concentric nested-radius hierarchy:
- **Outer Workspace Panels** (`16px` / `rounded-2xl`): Frames the active tool workspace (`#161613`) with a `1px` `#2b2a24` stroke.
- **Focal & Input Wells** (`12px` / `rounded-xl`): Focal UUID readout box, validator text field, bulk primary submit button, empty search well, and scrollable list region.
- **Controls & Interactive Rows** (`8px` / `rounded-lg`): Action buttons, version selector cards, preset buttons, segmented group tracks, bulk quantity/filter inputs, bulk UUID row cards, and anatomy bit blocks.
- **Compact Chips & Badges** (`6px` / `rounded-md`): Segmented toggle buttons, enclosure pills, sample chips, single-row copy icon buttons, and RFC version badges.
- **Inline Code & Keycaps** (`4px` / `rounded`): Shortcut `<kbd>` chips and inline `<code>` snippets.
- **Scrollbar Thumb** (`9999px` / `rounded-full`): Sole full-pill element in the system.

## Components

Controls combine flat `1px` borders, crisp state inversions, and subtle `150ms` color transitions without ornamental chrome.

### Buttons
- **Shape:** Standard action buttons use slightly rounded corners (`8px` radius); the full-width bulk submit button matches well containers (`12px` radius); compact utility/destructive buttons use `8px` radius and `6px` (`6px 10px`) padding.
- **Primary:** Solid Signal Yellow (`#f5c518`) with Signal Ink (`#11110e`), `600` weight, `10px 16px` padding (`12px` vertical padding full-width on bulk submit).
- **Hover / Focus:** Transitions to Signal Yellow Hover (`#ffd43b`) over `150ms` with `active:scale-[0.98]` (or `0.99` on full-width submit) and a `2px` `#f5c518` `:focus-visible` outline (`2px` offset). On copy confirmation in Single mode, fills with Validation Emerald (`#34d399`) and `#091811` ink.
- **Secondary / Utility / Destructive:** Secondary buttons (`Regenerate`, `Copy All`) pair Interactive Control (`#22211b`) with a `1px` `#3e3c32` border and `#f4f2eb` text, shifting to `#2a2820` and `#595547` on hover (and `150ms` color transitions; `Regenerate` rotates its icon `180deg` over `200ms`). Export buttons (`TXT`, `JSON`, `CSV`) pair Elevated Slate (`#1d1c17`) with a `#2b2a24` border and `#f5c518` icons. Destructive `Clear` uses `10%` `#f87171` fill, `25%` `#f87171` border, and `#fca5a5` text (`20%` fill on hover).

### Chips
- **Style:** Enclosure pills, quick sample chips, and preset quantity buttons use `1px` borders (`#2b2a24`), Charcoal Well (`#12120f`) fills, `#a8a496` text, `6px` (`rounded-md`) or `8px` (`rounded-lg`) corners, and `4px 10px`–`8px 10px` padding.
- **State:** Active segmented toggles (`Hyphens`, `Casing`) and active preset counts invert to solid `#f5c518` with `#11110e` `600`-weight ink; active enclosure pills and version cards use `#f5c518` border with `10%`–`15%` `#f5c518` tint and `#f5c518` or `#f4f2eb` text.

### Cards / Containers
- **Corner Style:** `16px` (`rounded-2xl`) for top-level tool panels; `12px` (`rounded-xl`) for focal UUID output; `8px` (`rounded-lg`) for version cards and bulk UUID rows.
- **Background:** `#161613` outer panel stepping to `#1d1c17` for focal readouts and bulk rows, or `#12120f` for unselected option cards.
- **Shadow Strategy:** None; flat tonal stepping only (see Elevation & Depth).
- **Border:** `1px solid #2b2a24` resting; bulk rows shift to `rgba(245, 197, 24, 0.5)` on hover while turning the UUID text `#f5c518`.
- **Internal Padding:** `24px`–`32px` (`p-6 sm:p-8`) on outer panels; `16px`–`24px` (`p-4 sm:p-6`) on focal readout; `10px 12px` on bulk rows.

### Inputs / Fields
- **Style:** Elevated Slate (`#1d1c17`) background, `1px solid #3e3c32` border, `#f4f2eb` monospace text (`#8d897c` placeholder), `12px` radius (`14px 16px` padding) on the validator input and `8px` radius (`6px 12px` / `6px 12px 6px 32px` padding) on bulk quantity and search filter inputs.
- **Focus:** Shifts border to Signal Yellow (`#f5c518`); paired with a `2px` `#f5c518` `:focus-visible` indicator (`2px` offset) per the global focus rule.
- **Error / Disabled:** Validation errors display inline beneath the validator hairline using `#f87171` status heading and `#fca5a5` explanatory copy rather than altering the input stroke.

### Navigation
- **Style:** Horizontally scrollable single-row tablist (`role="tablist"`, `flex-nowrap overflow-x-auto whitespace-nowrap`) anchored by a bottom `1px solid #2b2a24` hairline. Each tab (`12px 10px` padding on mobile expanding to `12px 14px` at `sm`, `14px` / `500`-weight label, `16px` icon) transitions text color over `150ms`.
- **States:** Inactive tabs sit in `#a8a496` and brighten to `#f4f2eb` on hover; the selected tab turns `#f5c518` with a flush `2px` `#f5c518` bottom indicator bar. Supports `ArrowLeft`, `ArrowRight`, `Home`, and `End` keyboard navigation; `Standards` aligns right on `sm` (`640px`+) via `sm:ml-auto`.

### 128-Bit UUID Anatomy Strip
A horizontally scrollable `8-4-4-4-12` flex strip (`gap-2`, `min-w-125`, `font-mono`, `12px`) inside `Standards` that illustrates bit allocation across five `8px`-rounded segments: `time_low (32b)` (`#f5c518/35` border, `#f5c518/10` fill, `#f5c518` hex) and `ver + time_hi` (`#f5c518/25` border, `#1d1c17` fill, `#f5c518` hex) stand out against neutral `#1d1c17` / `#3e3c32` segments for `time_mid`, `variant + clock`, and `node / random`.

## Do's and Don'ts

### Do:
- **Do** isolate one primary workflow per tab (`Single`, `Bulk`, `Validate & Decode`, `Standards`) so the active tool stays visible without scrolling past stacked sections.
- **Do** enforce **The Signal-Only Accent Rule** by using `#f5c518` strictly for primary actions, active states, decoded timestamps, focus indicators, and selection.
- **Do** apply `tabular-nums` and monospace stacks to every UUID, row number, quantity, timing readout, and decoded timestamp.
- **Do** convey depth with **The Flat Tonal Layering Rule** (`#0e0e0c` -> `#12120f` -> `#161613` -> `#1d1c17` -> `#22211b`) and `1px` `#2b2a24` / `#3e3c32` hairlines.
- **Do** maintain clear `2px` `#f5c518` `:focus-visible` outlines or rings across all interactive controls, inputs, and scrollable regions.

### Don't:
- **Don't** add drop shadows, frosted glass backdrops, ambient blurs, or pulsing hero badges to cards or buttons.
- **Don't** introduce secondary brand accents, AI-purple hues, or gradient text treatments.
- **Don't** suppress `:focus-visible` outlines (`focus:outline-none`) without providing an equivalent `2px` `#f5c518` `focus-visible:ring-2` indicator.
- **Don't** place uppercase eyebrow kickers above section titles or expand scope beyond RFC 4122 / RFC 9562 UUID workflows.
