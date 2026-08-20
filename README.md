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
the deterministic test suite.

## Architecture

- `life.js`: pure finite-grid B3/S23 computation and pattern fixtures;
- `app.js`: keyboard/pointer interface, pattern diagrams, and CSV chart;
- `index.html`: field-guide content and semantic structure;
- `styles.css`: project-local black, white, and Lindenwood-gold design system;
- `scripts/generate-data.mjs`: reproducible population CSV generator;
- `tests/life.test.js`: known-pattern and boundary tests.

The site has no third-party runtime dependency, analytics, cookies, account
requirement, or autoplay.

## Publication boundary

The intended GitHub target is
`https://github.com/buildLittleWorlds/game-of-life-field-guide`. Verify the
exact destination before creating or pushing. Canvas receives a normal link to
the verified public site; it does not receive an iframe.
