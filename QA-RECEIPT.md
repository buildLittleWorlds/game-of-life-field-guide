# Living Patterns QA receipt

- Date: 2026-08-20
- Target: local static build
- Publication state: published and verified

## Deterministic checks

`npm run check` regenerated the population CSV and passed eight tests:

- block remains stable;
- blinker has period two;
- glider recovers its normalized shape translated one row and one column after
  four generations;
- finite boundaries do not wrap;
- all four population series begin with the supplied seed and contain
  generations 0 through 128;
- block, blinker, and glider retain population in the sample;
- the R-pentomino does not reach the 160-by-160 data grid boundary during the
  sampled generations;
- the CSV contains exactly 516 unique pattern-generation observations.

## Browser checks

The local site was served at `http://127.0.0.1:8765/` and tested in the Codex
in-app browser.

- Page title and single H1 rendered correctly.
- Chart loaded four series from the CSV.
- The interactive grid rendered 900 cells.
- Step advanced the generation.
- Reset restored generation zero and the selected preset.
- Clear produced population zero without losing the selected reset target.
- Selecting the blinker produced population three.
- Start/Pause advanced the simulation and returned to a stopped state.
- Arrow keys moved roving keyboard focus between cells.
- Enter and Space each toggled the focused cell after an accessibility repair.
- No browser warnings or errors were reported.
- At a 390-by-844 viewport, the document had no horizontal overflow, the lab
  became one column, and the grid remained visible at 358 pixels wide.
- There were no duplicate IDs, skipped heading levels, missing internal
  targets, external scripts, or external stylesheets.
- The simulation did not autoplay.

## Contrast checks

Computed WCAG contrast ratios for primary text and focus relationships:

- Black on White: 21.00:1
- Dark Gold on White: 5.97:1
- Dark Gold on Pale Gold: 5.29:1
- Lindenwood Gold on Black: 8.41:1
- Rust on White: 7.31:1
- Green on White: 9.11:1

## Public deployment readback

- Repository: https://github.com/buildLittleWorlds/game-of-life-field-guide
- Public URL: https://buildlittleworlds.github.io/game-of-life-field-guide/
- GitHub Pages build: `built`
- Pages source: `main` branch, repository root
- HTTPS: enforced
- Browser readback confirmed the title, H1, 900 grid cells, four chart series,
  successful CSV load, and a working Step action.
- Public browser console warnings/errors: none.

The verified URL is recorded course-locally in `EXTERNAL-RESOURCES.md`. At the
time of this August 20 receipt, the Canvas module item was still the next
course-shell step. The course now contains that exact external-URL item; its
current Canvas destination and readback evidence remain course-local rather
than being copied into this public repository.

## 2026-08-21 local teaching-expansion check

Target: local working branch `codex/living-patterns-course-labs`. No push or
deployment was attempted, and the public readback above does not verify these
later files.

### Automated checks

`npm run check` regenerated 516 CSV observations and passed both suites:

- 8 of 8 original deterministic Life/data tests;
- 7 of 7 new site tests covering the eight stable module anchors, unique IDs,
  existing local targets and named fragments, HTTPS evidence routes, heading
  order, absence of remote runtime, embedded frames/objects, tracking hooks, or
  autoplay behavior, and eight dated reconstruction records.

### Browser checks

- `behind-the-build.html` rendered one H1, eight named module sections, six
  accessible table regions, and direct links to all eight full evidence files.
- At 1440 pixels, the page had no horizontal overflow; the title, orientation,
  navigation, and opening evidence route rendered as intended.
- At 390 by 844 pixels, the page had no document-level horizontal overflow;
  evidence grids became one column and wide tables remained inside explicitly
  scrollable regions.
- The Module 4 route landed at `#module-04` and showed all three direction
  cards, the reconstruction label, and the token table.
- Keyboard Tab exposed the skip link with a three-pixel gold outline and a
  black two-pixel surround.
- The existing field guide still loaded 900 grid cells, four chart series, and
  the generated-CSV status without warnings or errors.
- Step moved the simulator from generation 0 to 1. Enter toggled the first
  cell; Arrow Right moved focus to row 1, column 2; Space toggled that cell.
- At 390 pixels, the simulator remained one column, its grid was 358 pixels
  wide, and the document had no horizontal overflow.

### Remaining publication gate

An authorized publication still requires a new GitHub Pages build and browser
readback of the delivered `behind-the-build.html` route. Until then, only the
original August 20 field guide deployment is verified public.
