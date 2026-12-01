# Home Surface (`/`)

- **Target:** `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `components/home/*`, `components/Footer/index.tsx`
- **Mode:** Operate
- **Audience & Job:** Software and database engineers generating UUID v4/v7 identifiers, producing bulk test fixtures, and validating/decoding UUID timestamps beside a dark-mode IDE or terminal.

## Surface Strategy

- Consolidate the four stacked sections into a single focused workbench with clean mode switching (`Single`, `Bulk`, `Validate & Decode`) and keep `Standards` tucked into a secondary tab out of the main work area.
- Strip decorative ambient blurs, pulsing hero pill badges, gradient text, uppercase eyebrow kickers, and nested card-inside-card chrome.
- Anchor every interaction in a calm warm-charcoal workbench (`#0e0e0c` ground, `#161613` surface, `#2b2a24` hairlines) with high-contrast signal yellow (`#f5c518`) reserved for primary actions, active states, and keyboard focus.

## Direction contract

- **THESIS:** A quiet, single-pane developer UUID workbench that eliminates stacked card clutter and AI-purple gradients in favor of one active tool view at a time and instant keyboard-first output.
- **OWN-WORLD:** Warm obsidian-charcoal grounds (`#0e0e0c`, `#161613`), crisp `#2b2a24` 1px hairline rules, warm bone text (`#f4f2eb`), muted warm stone secondary text (`#a8a496`), and a single high-contrast signal yellow accent (`#f5c518` with `#11110e` ink on primary controls), plus semantic emerald/red strictly for validation and destructive actions. Browser surfaces (selection, caret, focus ring, scrollbar, tabular numerals) match the obsidian-and-yellow palette.
- **STORY:** An engineer opens the tool alongside an IDE, immediately sees and copies or regenerates a formatted v4/v7 UUID with `Space`/`C` or switches cleanly to Bulk or Validator without scrolling past redundant boxes.
- **FIRST VIEWPORT:** Compact header bar with product title (`UUID Generator`), concise one-line description, and horizontal workspace tabs (`Single`, `Bulk`, `Validate & Decode`, with `Standards` separated cleanly). Directly beneath sits the active Single UUID workspace: an uncluttered focal UUID readout with Copy & Regenerate controls, flat inline version & format controls separated by hairlines (no nested cards), and a compact metadata strip.
- **FORM:** Tabbed single-pane Operate workbench, position 1 (user-confirmed focused mode switcher on dark charcoal with warm yellow accents). `seed: none (unavailable)`
- **FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

