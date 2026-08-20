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
