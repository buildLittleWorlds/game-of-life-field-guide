# Living Patterns

An accessible, dependency-free field guide to Conway's Game of Life and the
instructor project for Fall 2026 Fundamentals of Applied AI.

## Local use

Run a static server from this directory so the data chart can load the CSV:

```text
python3 -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.

## Verification

```text
npm run check
```

The check regenerates `data/pattern-populations.csv` from `life.js` and runs
two dependency-free suites: eight deterministic Life/data tests and seven
static site/evidence tests.

## Architecture

- `life.js`: pure finite-grid B3/S23 computation and pattern fixtures;
- `app.js`: keyboard/pointer interface, pattern diagrams, and CSV chart;
- `index.html`: field-guide content and semantic structure;
- `behind-the-build.html`: eight-module teaching companion with stable anchors;
- `evidence/`: dated, honestly labeled post-build reconstruction records;
- `styles.css`: project-local black, white, and Lindenwood-gold design system;
- `scripts/generate-data.mjs`: reproducible population CSV generator;
- `tests/life.test.js`: eight known-pattern, boundary, series, and CSV tests;
- `tests/site.test.js`: anchors, IDs, links, headings, runtime/embedding
  boundaries, and reconstruction-label checks.

The site has no third-party runtime dependency, analytics, cookies, account
requirement, or autoplay.

## Publication

- Public site: https://buildlittleworlds.github.io/game-of-life-field-guide/
- Repository: https://github.com/buildLittleWorlds/game-of-life-field-guide
- GitHub Pages source: `main` branch, repository root
- HTTPS: enforced

The public deployment was verified in a browser after GitHub reported the
Pages build complete. Canvas receives a normal external link to the verified
site; it does not receive an iframe.

The August 21 Behind the Build expansion was created after the original
deployment receipt, then deployed from commit `ed42ca3` and read back at its
public route. `PUBLICATION.json` records that separate verification so the
original field-guide receipt and the later teaching expansion remain distinct.
