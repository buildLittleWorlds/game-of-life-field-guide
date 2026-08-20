import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { generatePopulationSeries, PATTERNS } from "../life.js";

const currentDirectory = dirname(fileURLToPath(import.meta.url));
const outputPath = resolve(currentDirectory, "../data/pattern-populations.csv");
const generations = 128;
const rows = ["pattern,pattern_label,generation,live_cells"];

for (const patternName of Object.keys(PATTERNS)) {
  const label = PATTERNS[patternName].label;
  for (const entry of generatePopulationSeries(patternName, generations)) {
    rows.push(`${patternName},${label},${entry.generation},${entry.population}`);
  }
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${rows.join("\n")}\n`, "utf8");
console.log(`Wrote ${rows.length - 1} observations to ${outputPath}`);
