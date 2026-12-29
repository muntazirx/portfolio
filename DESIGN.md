# Design System

Design tokens and layout rules for `muntazirmehdi.com`, defined in [`src/app/globals.css`](src/app/globals.css).

## Core Principles

1. **Clear signifiers (*The Design of Everyday Things*):** Interactive elements must look interactive before hover. Prose links carry a subtle underline (`--link-underline`); external links show a `↗` indicator (`ArrowUpRight`); internal action links show `→` or `←`; keyboard shortcuts (`kbd-key`) supplement text labels (`Search /`) rather than standing alone as mystery-meat buttons.
2. **One target per row (*Don't Make Me Think*):** Index rows (`PostList`, `Labs`, `Certifications`) wrap the entire row in a single `RowLink` rather than placing two separate links to the same URL at opposite ends of a row.
3. **Conventional labels:** Use direct, self-evident names (`Writing`, `CV`, `Search`, `Labs`, `Certifications`, `Skills`) instead of vague metaphors (`Jump`, `Credentials`, `Technical Stack`).
4. **Equal rhythm around dividers:** Every section divider sits *between* sections with equal space above and below (`--section-space: 3rem`), never directly underlining a section heading on one page and sitting between sections on another.

## Tokens

### Color (`:root`)

| Token | Value | Role |
| --- | --- | --- |
| `--background` | `#0c0d0e` | Page canvas |
| `--surface` | `#131517` | Recessed/contained blocks (code blocks, badges, dialog, buttons) |
| `--surface-raised` | `#181b1e` | Active/selected row inside a `--surface` container |
| `--heading` | `#ededec` | Headings, active navigation, primary titles |
| `--foreground` | `#a5aab2` | Running body copy and descriptions |
| `--muted` | `#7e8590` | Dates, timestamps, captions, secondary labels |
| `--accent` | `#68c7a3` | Hover highlights, active TOC rail, status indicator, callout tint |

### Borders & Lines (1px weight, 3 strengths)

Never use ad-hoc border utilities such as `border-foreground/10` or `border-foreground/15`.

| Token | Value | Role |
| --- | --- | --- |
| `--border` | `rgba(255, 255, 255, 0.075)` | Section dividers, code blocks, figures, passive containers |
| `--border-strong` | `rgba(255, 255, 255, 0.14)` | Interactive controls (`.btn`, `.kbd-key`), modal dialog, avatar ring |
| `--border-hover` | `rgba(255, 255, 255, 0.26)` | Hover border state on interactive controls |
| `--link-underline` | `rgba(255, 255, 255, 0.2)` | Resting underline on inline prose links |

### Border Radius (2 steps)

| Token | Value | Role |
| --- | --- | --- |
| `--radius-sm` (`rounded-sm`) | `4px` | Small elements: `.kbd-key`, inline `<code>`, cert logo frame, command rows, article images |
| `--radius-md` (`rounded-md`) | `6px` | Containers and primary buttons: `.btn`, `.code-block`, `.callout`, `.panel`, modal dialog |

### Layout & Spacing

| Token / Class | Value | Role |
| --- | --- | --- |
| `--page-width` | `700px` | Reading and index column width (`1040px` outer grid on blog posts with sidebar TOC) |
| `--section-space` | `3rem` (`48px`) | Vertical padding above and below every section divider (`1.25rem` in `@media print`) |
| `--label-col` | `10rem` (`160px`) | Left label column width in two-column grids (`Experience`, `Skills`) |
| `.page` | `3rem 1.25rem 4rem` (`4rem 1.5rem 4rem` on `sm+`) | Standard page wrapper |
| `.page-row` | `max-width: 700px`, `1.25rem` / `1.5rem` inline padding | Masthead and footer inner row, aligned to `.page` |

## Typography Roles

- **Sans (`Geist`):** All running copy, headings, navigation links, and interactive action buttons (`.btn`).
- **Mono (`JetBrains Mono`, `.mono`):** Dates, reading times, file paths, tags, command hints, keyboard keys (`.kbd-key`), and code blocks — always with tabular numerals (`tabular-nums`).
- **Section label (`.section-label`):** `0.82rem`, weight `500`, sentence case, `--heading`.
- **UI Eyebrow (`.eyebrow`):** `0.68rem`, mono, uppercase, `0.05em` tracking, `--muted` — reserved for small UI chrome (`Contents`, `Previous`, `Next`, command palette groups, callout header).

## Copy & Voice Rules

- State facts and technical steps directly; skip throat-clearing intros (*"From a detection standpoint, what stood out was..."*) and moralizing wrap-up one-liners at the end of sections.
- Avoid LLM contrast formulas (*"This isn't X — it's Y"*, *"Compromising a host rarely matters just for X; rather..."*) and stacked rule-of-three tricolons.
- Prefer concrete nouns and tool names (`Splunk`, `Ligolo-ng`, `/etc/passwd`, `Certifications`, `Skills`) over resume filler (*"practitioner"*, *"end-to-end"*, *"Technical Stack"*).
