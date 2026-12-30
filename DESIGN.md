# Design System Specification

Canonical token, spacing, typography, icon, and interaction rules for `muntazirmehdi.com`, implemented in [`src/app/globals.css`](src/app/globals.css).

---

## 1. Design Principles

1. **Strict 4/8pt Spatial Grid:** Every padding, margin, gap, and control height comes strictly from the 7-step scale: **`4 · 8 · 12 · 16 · 24 · 32 · 48px`**. Arbitrary bracketed utilities (`text-[...]`, `max-w-[...]`, `pt-[...]`) and off-scale steps (`2px`, `6px`, `10px`, `14px`, `20px`, `40px`, `44px`, `56px`, `64px`, `80px`) are prohibited.
2. **Clear Signifiers (*The Design of Everyday Things*):**
   - Different affordances wear distinct signifiers: prose links carry a resting underline (`--link-underline`); primary/secondary actions wear bordered surfaces (`.btn`, `.btn-trigger`); navigation tabs expose an active `1px` `--accent` bottom rail (`.nav-link[aria-current="page"]`); article scroll position lights a `1px` `--accent` left rail (`.toc-list`).
   - External destinations always show `↗` (`ArrowUpRight`); internal forward/back jumps show `→` / `←` (`ArrowRight` / `ArrowLeft`).
3. **Zero Cognitive Friction (*Don't Make Me Think*):**
   - **One hit target per row:** List rows (`PostList`, `Labs`, `Certifications`) wrap the entire row in a single `RowLink`.
   - **Single horizontal spine on structured pages:** `/cv` and Homepage `Experience` lock onto `.split-row` (`160px` monospace metadata column + `24px` gutter + `1fr` content column) so dates, acronyms, platforms, and categories scan down a single vertical axis.
4. **Aggressive Editing:** Never repeat metadata already stated in the adjacent line (no duplicate tag clouds under 2-sentence lab notes, no 5× repeated `"Verify"` words next to dates, no unexplained status dots, no ragged left icons in command lists).

---

## 2. Token Specification

### Surfaces & Elevation

| Token | Value | Role |
| --- | --- | --- |
| `--bg-canvas` | `#0c0d0e` | Level 0 — page background and recessed keycap face |
| `--bg-surface` | `#131517` | Level 1 — contained blocks (`.code-block`, `.panel`, `.btn-trigger`, badge frames) |
| `--bg-elevated` | `#171a1e` | Level 2 — raised controls (`.btn`) and floating dialog (`.command-dialog`) |
| `--bg-active` | `rgba(255, 255, 255, 0.055)` | Active/selected command row and subtle control hover state |
| `--bg-backdrop` | `rgba(0, 0, 0, 0.72)` | Modal backdrop scrim |

### Text & Accent

| Token | Value | Contrast on Canvas | Role |
| --- | --- | --- | --- |
| `--text-primary` | `#ededec` | ~16.5:1 (AAA) | Headings, row titles, active navigation, active TOC item |
| `--text-secondary` | `#a7acb4` | ~8.6:1 (AAA) | Running prose, row descriptions, CV bullets |
| `--text-tertiary` | `#7d8490` | ~5.0:1 (AA) | Timestamps, eyebrows, inactive nav, captions, secondary metadata |
| `--accent` | `#68c7a3` | ~9.8:1 (AAA) | Active nav/TOC rails, hover title accent, copy confirmation, focus ring |
| `--accent-subtle` | `8%` `--accent` | — | `.callout` background fill |
| `--accent-border` | `28%` `--accent` | — | `.callout` `1px` border |

### Borders, Radius, Shadows & Motion

| Category | Token | Value | Role |
| --- | --- | --- | --- |
| **Borders (`1px`)** | `--border-subtle` | `rgba(255, 255, 255, 0.075)` | Section dividers, code blocks, figures, `.btn-trigger` at rest, leader lines |
| | `--border-default` | `rgba(255, 255, 255, 0.14)` | `.btn`, `.kbd-key`, `.command-dialog`, avatar ring |
| | `--border-strong` | `rgba(255, 255, 255, 0.26)` | Control hover border and hovered row leader line |
| **Radius** | `--radius-sm` | `4px` | `.kbd-key`, `.btn-ghost`, inline `<code>`, command rows, badge frames, images |
| | `--radius-md` | `6px` | `.btn`, `.btn-trigger`, `.code-block`, `.callout`, `.panel`, `.command-dialog` |
| **Shadows** | `--shadow-key` | `0 1px 0 rgba(255, 255, 255, 0.04)` | Keycap bottom highlight |
| | `--shadow-overlay` | `0 24px 48px -12px rgba(0, 0, 0, 0.76), 0 0 0 1px rgba(255, 255, 255, 0.04)` | Floating command dialog elevation |
| **Motion** | `--duration-fast` | `140ms` | Color, border, background, and sibling-opacity transitions |
| | `--ease-out` | `cubic-bezier(0.2, 0, 0, 1)` | Standard responsive deceleration curve |

---

## 3. Strict 4/8pt Spacing & Layout Scale

| Token | Pixels | `rem` | Tailwind | Canonical Usage |
| --- | --- | --- | --- | --- |
| `--space-1` | `4px` | `0.25rem` | `1` | Inline text-to-arrow gap, `.kbd-key` & inline `<code>` horizontal padding, mobile `.split-row` stack gap |
| `--space-2` | `8px` | `0.5rem` | `2` | `.btn` / `.btn-trigger` icon gap, row description top offset (`mt-2`), `.command-list` padding, article list item gap |
| `--space-3` | `12px` | `0.75rem` | `3` | `.btn` inline padding, compact list vertical stack (`Certifications`, `Skills`), dialog search bar vertical padding |
| `--space-4` | `16px` | `1rem` | `4` | Mobile page gutter, container padding (`.panel`, `.callout`, `pre`), paragraph stack (`space-y-4`), `.kbd-key` height |
| `--space-6` | `24px` | `1.5rem` | `6` | Desktop page gutter, `.section-header` bottom margin, index list stack (`PostList`, `Labs`, `Experience`), `.split-row` column gutter, nav item gap, `.code-block` margin |
| `--space-8` | `32px` | `2rem` | `8` | `.btn` & `.btn-trigger` height, mobile `.page` top padding, `.article-header` padding/margin, `<figure>` & `h3` margin, CV experience stack |
| `--space-12` | `48px` | `3rem` | `12` | Universal structural interval: Masthead height, Footer height, desktop `.page` top/bottom padding, space above & below every section divider, article `h2` top margin, `.article-shell` column gap |

**Container widths (all exact 8pt multiples):**
- `--page-width`: `44rem` (`704px`)
- `--article-width`: `64rem` (`1024px`)
- `--toc-col`: `13rem` (`208px`)
- `--label-col`: `10rem` (`160px`)
- `.command-dialog`: `32rem` (`512px`)
- `.figure-compact` / `.figure-medium`: `22rem` (`352px`) / `32rem` (`512px`)

---

## 4. Typography Scale (7 Steps · 4pt Baseline · 2 Weights)

- **Families:** `Geist` (`--font-sans`) for language & UI controls; `JetBrains Mono` (`--font-mono`, `"zero"`, `"ss01"`, `tabular-nums`) for technical data, eyebrows, keycaps, and code.
- **Weights:** `400` (Regular) and `500` (Medium) only.

| Token | Size | Line-Height | Weight | Tracking | Semantic Class / Element |
| --- | --- | --- | --- | --- | --- |
| `--text-2xs` | `11px` (`0.6875rem`) | `16px` (`1`) | `500` | `0.06em` | `.eyebrow` (uppercase structural headings), `.kbd-key` |
| `--text-xs` | `12px` (`0.75rem`) | `16px` / `20px` | `400` | `0` | `.text-meta` (`16px` leading), `.toc-list` & `pre` (`20px` leading), `figcaption` |
| `--text-sm` | `14px` (`0.875rem`) | `20px` / `24px` | `400` / `500` | `0` | `.text-ui`, `.nav-link`, `.btn`, `.btn-trigger` (`20px`); `.text-copy` (`24px`) |
| `--text-base` | `16px` (`1rem`) | `24px` / `28px` | `500` / `400` | `-0.015em` / `0` | `.row-title` & `.prose-blog h3` (`500`, `24px`); `.text-prose` & `.prose-blog` (`400`, `28px`) |
| `--text-lg` | `20px` (`1.25rem`) | `28px` | `500` / `400` | `-0.02em` | `.prose-blog h2` (`500`), `.heading-intro` mobile (`400`) |
| `--text-xl` | `24px` (`1.5rem`) | `32px` / `36px` | `500` / `400` | `-0.025em` / `-0.02em` | `.heading-page` (`500`, `32px`), `.heading-intro` desktop (`400`, `36px`) |
| `--text-2xl` | `28px` (`1.75rem`) | `36px` | `500` | `-0.025em` | `.heading-display` (Article `<h1>`, CV name `<h1>`) |

---

## 5. Cohesive Icon Specification

- **Set & Stroke:** `lucide-react` rendered globally at **`stroke-width: 1.65`** (`svg.lucide` in `globals.css`) to harmonize with `1px` hairline dividers and `Geist` strokes.
- **2-Step Size Grid (4pt aligned):**
  - `12px` (`size-3`): Inline directional & utility icons (`ArrowUpRight`, `ArrowRight`, `ArrowLeft`, `Copy`, `Check`, `Rss`, masthead `Search` trigger icon).
  - `16px` (`size-4`): Primary control & input icons (`.btn` `Download` icon, `.command-dialog` `Search` input icon).
- **Strict Functional Vocabulary:** Icons appear *only* as directional or action signifiers—never as decorative bullets or asymmetric list prefixes.
