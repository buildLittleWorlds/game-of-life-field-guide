# Revision log

## 2026-08-20 — initial complete build

- Implemented the dependency-free field guide and finite B3/S23 simulator.
- Added block, blinker, glider, and R-pentomino presets.
- Added the reproducible population dataset and accessible SVG chart.
- Added black, white, and Lindenwood-gold project tokens and authentic pattern
  motifs.
- Added research sources, claim boundaries, AI-use disclosure, accessibility
  statement, and limitations.
- Added deterministic tests and local browser QA.

## 2026-08-20 — keyboard activation repair

Browser testing found that arrow-key focus worked but native button activation
was inconsistent for grid cells. Added explicit, default-preventing Enter and
Space handling. Retesting confirmed that both keys toggle the focused cell
exactly once.

## 2026-08-21 — Behind the Build teaching expansion

- Added an eight-module `behind-the-build.html` companion and linked it from
  the field guide navigation and process section.
- Added eight dated evidence records that identify themselves as later
  teaching reconstructions rather than original transcripts or commit history.
- Added medium-neutral stretch prompts alongside an explicitly optional static
  website/GitHub path for every module.
- Added worked evidence for prompt revision, deterministic correction, source
  boundaries, visual selection, data interpretation, project planning,
  implementation and repair, and accepted/revised/rejected critique.
- Added seven static tests for stable anchors, unique IDs, link targets, HTTPS
  evidence routes, heading order, local-runtime constraints, and honest labels;
  retained all eight deterministic Life/data tests.
- Completed local desktop and 390-pixel browser review.
- Deployed commit `ed42ca3` through GitHub Pages and read back the public
  `behind-the-build.html` route at desktop and mobile widths with all eight
  anchors present, no document overflow, and no console warnings or errors.
