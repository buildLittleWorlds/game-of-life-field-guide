import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  PATTERNS,
  createGrid,
  generatePopulationSeries,
  gridsEqual,
  liveCoordinates,
  nextGeneration,
  normalizeCoordinates,
  population,
  seedPattern
} from "../life.js";

test("a block remains stable", () => {
  const block = seedPattern("block", 12, 12, [4, 4]);
  assert.ok(gridsEqual(block, nextGeneration(block)));
  assert.equal(population(block), 4);
});

test("a blinker has period two", () => {
  const initial = seedPattern("blinker", 12, 12, [5, 4]);
  const afterOne = nextGeneration(initial);
  const afterTwo = nextGeneration(afterOne);
  assert.equal(population(afterOne), 3);
  assert.ok(!gridsEqual(initial, afterOne));
  assert.ok(gridsEqual(initial, afterTwo));
});

test("a glider recovers its shape one row and column away after four generations", () => {
  const initial = seedPattern("glider", 20, 20, [5, 5]);
  let evolved = initial;
  for (let generation = 0; generation < 4; generation += 1) {
    evolved = nextGeneration(evolved);
  }
  const originalCoordinates = liveCoordinates(initial);
  const evolvedCoordinates = liveCoordinates(evolved);
  assert.deepEqual(normalizeCoordinates(evolvedCoordinates), normalizeCoordinates(originalCoordinates));
  assert.equal(Math.min(...evolvedCoordinates.map(([row]) => row)), Math.min(...originalCoordinates.map(([row]) => row)) + 1);
  assert.equal(Math.min(...evolvedCoordinates.map(([, column]) => column)), Math.min(...originalCoordinates.map(([, column]) => column)) + 1);
});

test("finite boundaries do not wrap", () => {
  const grid = createGrid(5, 5);
  grid[0][0] = 1;
  grid[0][4] = 1;
  grid[4][0] = 1;
  assert.equal(population(nextGeneration(grid)), 0);
});

test("population series starts with the supplied seeds and contains 129 observations", () => {
  const expectedPopulations = { block: 4, blinker: 3, glider: 5, rPentomino: 5 };
  for (const patternName of Object.keys(PATTERNS)) {
    const series = generatePopulationSeries(patternName, 128);
    assert.equal(series.length, 129);
    assert.equal(series[0].population, expectedPopulations[patternName]);
    assert.equal(series.at(-1).generation, 128);
  }
});

test("stable, oscillating, and moving sample patterns retain population", () => {
  for (const patternName of ["block", "blinker", "glider"]) {
    const values = new Set(generatePopulationSeries(patternName, 32).map((entry) => entry.population));
    assert.equal(values.size, 1);
  }
});

test("the R-pentomino sample does not reach the data grid boundary", () => {
  let grid = seedPattern("rPentomino", 160, 160);
  for (let generation = 0; generation <= 128; generation += 1) {
    const coordinates = liveCoordinates(grid);
    assert.ok(coordinates.every(([row, column]) => row > 0 && row < 159 && column > 0 && column < 159));
    grid = nextGeneration(grid);
  }
});

test("the generated CSV contains every pattern and generation exactly once", () => {
  const currentDirectory = dirname(fileURLToPath(import.meta.url));
  const csvPath = resolve(currentDirectory, "../data/pattern-populations.csv");
  const rows = readFileSync(csvPath, "utf8").trim().split("\n");
  assert.equal(rows[0], "pattern,pattern_label,generation,live_cells");
  assert.equal(rows.length, 517);
  const keys = new Set(rows.slice(1).map((row) => {
    const [patternName, , generation] = row.split(",");
    return `${patternName}:${generation}`;
  }));
  assert.equal(keys.size, 516);
});
