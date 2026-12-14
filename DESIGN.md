# DESIGN.md

## Visual World: Swiss Technical Specimen
- **Mode**: Experience (the work leads from the first viewport via a live interactive Specimen Stage).
- **Color Strategy**: Committed — Deep Cobalt Ultramarine (`#1438B8`, deep `#0E298D`) owns the full opening stage and drawer header; Mineral Paper (`#F4F5F2`) and Technical Paper (`#EAECE6`) carry the editorial case studies and interactive ledger; Deep Ink (`#101419`) anchors high-contrast text; Signal Vermilion (`#D13B22`) marks focus rings and live/remote pipeline paths.
- **Typography**:
  - Display: `Bricolage Grotesque` (weights 500–800, tracking `-0.02em` to `-0.03em`, balanced headlines).
  - Body: `Golos Text` (weights 400–600, measure 52–64ch).
  - Technical / Data: `JetBrains Mono` (strictly for specimen codes, repository paths, dates, and stack tokens; tabular numerals enabled).
- **Layout & Craft Floor**:
  - Zero eyebrow/kickers above headings.
  - Zero uniform icon+heading+text card grids: flagship projects use alternating asymmetric editorial spreads with authored geometric SVG architecture schematics; the full 22-project catalog uses a searchable, filterable engineering ledger with a slide-over Specimen Inspector drawer.
  - Browser surfaces themed (`::selection`, scrollbar, `caret-color`, `:focus-visible`, `text-underline-offset`).
  - One exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`) for stage transitions and drawer entry, honoring `prefers-reduced-motion`.
