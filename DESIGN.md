---
name: Green B2B Match
description: Dense, calm workspace for finding and comparing sustainable suppliers (demo with fictional data).
colors:
  pine: "#166848"
  pine-hover: "#10543a"
  pine-soft: "#e5f1ea"
  ground: "#f6f7f5"
  surface: "#ffffff"
  rail: "#f0f2ef"
  sunken: "#f3f5f2"
  hairline: "#e1e5e1"
  hairline-strong: "#c8cfc9"
  ink: "#141a17"
  ink-2: "#454f4a"
  ink-3: "#606a65"
  warn: "#8c5800"
  warn-soft: "#fbf1db"
  crit: "#b02218"
  crit-soft: "#fce9e6"
  dark-ground: "#0d100f"
  dark-surface: "#141816"
  dark-hairline: "#262d29"
  dark-ink: "#e7ebe8"
  dark-ink-3: "#8c9691"
  dark-pine: "#56c490"
typography:
  title:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: "28px"
    letterSpacing: "-0.01em"
  sheet-title:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: "26px"
  figure:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: "24px"
  body:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
  secondary:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "18px"
  label:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "16px"
rounded:
  tile: "4px"
  control: "6px"
  panel: "8px"
  sheet: "12px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  xxl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.surface}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "32px"
  button-primary-hover:
    backgroundColor: "{colors.pine-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "32px"
  button-secondary-hover:
    backgroundColor: "{colors.sunken}"
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    height: "32px"
  cert-tile:
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.tile}"
    height: "20px"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
  nav-item-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "32px"
---

# Design System: Green B2B Match

## Overview

A sourcing desk, not a pitch. The product is read as tables and reports: suppliers in a sortable table with a detail sheet, compare as a measure-by-supplier grid, partnerships and impact as report pages. The world is the garment care label: white work surfaces on a cool off-white ground, charcoal type, hairline seams, and certifications shown as small outlined code tiles like care symbols. One accent, pine green, means "selected or yours" and nothing else.

Every screen carries a "Demo data" strip: all companies and figures are fictional.

## Colors

Tokens live as RGB channels in `src/index.css` (`--bg`, `--surface`, `--ink`…) and map to Tailwind colours in `tailwind.config.js`. Dark theme is its own set of values under `prefers-color-scheme: dark`, not an inversion.

### Primary

- **Pine** (`#166848`, dark `#56c490`): primary button, checkbox and selected rows (on `pine-soft`), active nav icon, "best" marks in compare, and the buyer's own data (monthly CO₂ chart, CSRD meters).

### Neutral

- **Ground** `#f6f7f5`, **Surface** `#ffffff`, **Rail** `#f0f2ef` (sidebar), **Sunken** `#f3f5f2` (table headers, hover, row headers).
- **Hairline** `#e1e5e1` divides; **Hairline strong** `#c8cfc9` outlines controls and tiles.
- **Ink** `#141a17` text, **Ink 2** `#454f4a` secondary text, **Ink 3** `#606a65` labels, units and neutral data bars. All text pairs pass 4.5:1 in both themes.

### Status

- **Warn** `#8c5800` on `#fbf1db`: medium risk, pending, the demo-data tag. **Crit** `#b02218`: high risk, destructive hover. Always with a dot and a word, never colour alone.

### Named Rules

- **The Accent Means Yours rule.** Pine marks selection, the primary action and the buyer's own figures. Directory data (scores, certification counts, verified marks) stays neutral ink.

## Typography

One family: Geist Variable, self-hosted through `@fontsource-variable/geist`. Tabular figures (`.num`, and all tables) wherever numbers live.

### Hierarchy

- **Title** 22/28 semibold, -0.01em: page h1.
- **Sheet title** 18/26 semibold: supplier name in the profile.
- **Figure** 16/24 semibold: summary-row values.
- **Body** 14/20: UI default, table cells.
- **Secondary** 13/18: places, notes, captions.
- **Label** 12/16 medium, Ink 3: field and column labels. Nothing is set smaller than 12px.

Inputs are 16px below 768px so iOS does not zoom.

## Layout

- Desktop (≥1024): 232px sidebar on Rail + main column, max content width 1200px, padding 32px.
- Tablet (768–1023): top bar with inline nav tabs; table hides water and certification columns progressively.
- Phone (<768): top bar, bottom tab bar, tables become stacked lists; compare becomes one block per measure with a sticky row of supplier names.
- Spacing steps 4/8/12/16/24/32. Page header to content 16px; panels in a grid with 16px gaps.

## Elevation & Depth

Flat. Panels are separated by 1px hairlines, not shadows. The only shadows are on things that float: the toast and the active nav item's 1px ring. The supplier sheet sits on a 36% dark backdrop.

## Shapes

Tiles 4px, controls 6px, panels 8px, phone sheet top corners 12px. Bars are 4px (1.5–2px high meters fully rounded); chart columns have 4px top corners anchored to the baseline.

## Components

### Buttons

32px high (40px on phones where they are primary touch targets). Primary pine, secondary white with strong hairline, ghost text-only. Active state nudges down 0.5px and scales to 0.985.

### Cards / Containers

`.panel`: Surface, 1px Hairline border, 8px radius, no shadow. Never nested.

### Inputs / Fields

`.field`: 32px, strong hairline border, focus turns the border pine with a 3px pine ring at 18% alpha. Selects use a drawn chevron.

### Navigation

Sidebar items 32px: inactive Ink 2, hover 5% ink wash, active on Surface with a 1px hairline ring and pine icon. Counts right-aligned in tabular figures.

### Certification tiles (signature)

`.cert-tile`: 20px high, min 28px wide, 1px strong hairline, 12px semibold code (GOTS, ISO, OTX…), with the full standard name as visually hidden text and tooltip. Same size in the table, profile, compare and impact.

### Bars

`Bar`: 4px track on Hairline, value on a fixed scale (score 0–100, CO₂ 0–3 kg, water 0–30 L) so lengths compare across views. Optional 1px Ink 2 tick for the category average.

## Do's and Don'ts

### Do:

- Do keep figures right-aligned and tabular in tables.
- Do show an honest notice for any action the demo cannot perform.
- Do give every empty result a next step (clear filters, choose suppliers, find suppliers).

### Don't:

- Don't use the accent for directory data or decoration.
- Don't add hero metric tiles; use a summary row or a totals row.
- Don't put a kicker above a heading; place meta below the title.
- Don't use real company or client-brand names in demo data.
