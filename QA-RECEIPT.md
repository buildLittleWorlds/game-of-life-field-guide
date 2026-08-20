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

The verified URL is recorded course-locally in `EXTERNAL-RESOURCES.md`. The
Canvas authority reserves `canvas-links.yml` for same-course Canvas
destinations, so the future module manifest must declare this as an exact
`external-url` item instead.
