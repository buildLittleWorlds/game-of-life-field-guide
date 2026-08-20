import {
  DEFAULT_COLUMNS,
  DEFAULT_ROWS,
  PATTERNS,
  cloneGrid,
  nextGeneration,
  population,
  seedPattern
} from "./life.js";

const gridElement = document.querySelector("#life-grid");
const generationElement = document.querySelector("#generation-value");
const populationElement = document.querySelector("#population-value");
const announcementElement = document.querySelector("#lab-announcement");
const startButton = document.querySelector("#start-pause");
const stepButton = document.querySelector("#step");
const resetButton = document.querySelector("#reset");
const clearButton = document.querySelector("#clear");
const presetSelect = document.querySelector("#preset");

let selectedPattern = "glider";
let grid = seedPattern(selectedPattern);
let generation = 0;
let running = false;
let timer = null;
let activeCellIndex = Math.floor((DEFAULT_ROWS * DEFAULT_COLUMNS) / 2);
const cellButtons = [];

function announce(message) {
  announcementElement.textContent = "";
  requestAnimationFrame(() => {
    announcementElement.textContent = message;
  });
}

function updateStatus() {
  generationElement.textContent = String(generation);
  populationElement.textContent = String(population(grid));
}

function renderGrid() {
  for (let row = 0; row < DEFAULT_ROWS; row += 1) {
    for (let column = 0; column < DEFAULT_COLUMNS; column += 1) {
      const index = row * DEFAULT_COLUMNS + column;
      const alive = grid[row][column] === 1;
      const button = cellButtons[index];
      button.dataset.alive = String(alive);
      button.setAttribute("aria-pressed", String(alive));
      button.setAttribute("aria-label", `Row ${row + 1}, column ${column + 1}, ${alive ? "alive" : "dead"}`);
    }
  }
  updateStatus();
}

function pause(shouldAnnounce = false) {
  running = false;
  if (timer) window.clearInterval(timer);
  timer = null;
  startButton.textContent = "Start";
  startButton.setAttribute("aria-pressed", "false");
  if (shouldAnnounce) announce("Simulation paused.");
}

function advance() {
  grid = nextGeneration(grid);
  generation += 1;
  renderGrid();
}

function start() {
  running = true;
  startButton.textContent = "Pause";
  startButton.setAttribute("aria-pressed", "true");
  timer = window.setInterval(advance, 250);
  announce("Simulation started.");
}

function resetToSelectedPattern() {
  pause();
  grid = seedPattern(selectedPattern);
  generation = 0;
  renderGrid();
  announce(`${PATTERNS[selectedPattern].label} restored at generation zero.`);
}

function clearGrid() {
  pause();
  grid = grid.map((row) => row.map(() => 0));
  generation = 0;
  renderGrid();
  announce("Grid cleared. Reset will restore the selected preset.");
}

function toggleCell(index) {
  pause();
  const row = Math.floor(index / DEFAULT_COLUMNS);
  const column = index % DEFAULT_COLUMNS;
  const next = cloneGrid(grid);
  next[row][column] = next[row][column] ? 0 : 1;
  grid = next;
  generation = 0;
  renderGrid();
  announce(`Row ${row + 1}, column ${column + 1} is now ${grid[row][column] ? "alive" : "dead"}.`);
}

function moveFocus(index) {
  activeCellIndex = Math.max(0, Math.min(DEFAULT_ROWS * DEFAULT_COLUMNS - 1, index));
  cellButtons.forEach((button, buttonIndex) => {
    button.tabIndex = buttonIndex === activeCellIndex ? 0 : -1;
  });
  cellButtons[activeCellIndex].focus();
}

function handleGridKeydown(event, index) {
  if (event.key === " " || event.key === "Enter") {
    event.preventDefault();
    toggleCell(index);
    return;
  }
  const row = Math.floor(index / DEFAULT_COLUMNS);
  const column = index % DEFAULT_COLUMNS;
  let nextIndex = index;
  if (event.key === "ArrowUp") nextIndex = Math.max(0, row - 1) * DEFAULT_COLUMNS + column;
  else if (event.key === "ArrowDown") nextIndex = Math.min(DEFAULT_ROWS - 1, row + 1) * DEFAULT_COLUMNS + column;
  else if (event.key === "ArrowLeft") nextIndex = row * DEFAULT_COLUMNS + Math.max(0, column - 1);
  else if (event.key === "ArrowRight") nextIndex = row * DEFAULT_COLUMNS + Math.min(DEFAULT_COLUMNS - 1, column + 1);
  else if (event.key === "Home") nextIndex = row * DEFAULT_COLUMNS;
  else if (event.key === "End") nextIndex = row * DEFAULT_COLUMNS + DEFAULT_COLUMNS - 1;
  else return;
  event.preventDefault();
  moveFocus(nextIndex);
}

function buildInteractiveGrid() {
  gridElement.style.setProperty("--columns", DEFAULT_COLUMNS);
  gridElement.setAttribute("aria-rowcount", String(DEFAULT_ROWS));
  gridElement.setAttribute("aria-colcount", String(DEFAULT_COLUMNS));
  for (let row = 0; row < DEFAULT_ROWS; row += 1) {
    for (let column = 0; column < DEFAULT_COLUMNS; column += 1) {
      const index = row * DEFAULT_COLUMNS + column;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "life-cell";
      button.setAttribute("role", "gridcell");
      button.tabIndex = index === activeCellIndex ? 0 : -1;
      button.addEventListener("click", () => toggleCell(index));
      button.addEventListener("keydown", (event) => handleGridKeydown(event, index));
      button.addEventListener("focus", () => {
        activeCellIndex = index;
      });
      gridElement.append(button);
      cellButtons.push(button);
    }
  }
  renderGrid();
}

function buildMiniGrids() {
  document.querySelectorAll("[data-pattern-grid]").forEach((element) => {
    const patternName = element.dataset.patternGrid;
    const pattern = PATTERNS[patternName];
    const liveSet = new Set(pattern.cells.map(([row, column]) => `${row},${column}`));
    element.setAttribute("aria-label", `${pattern.label}: ${pattern.description}`);
    for (let row = 0; row < 5; row += 1) {
      for (let column = 0; column < 5; column += 1) {
        const cell = document.createElement("span");
        cell.className = "mini-cell";
        cell.dataset.alive = String(liveSet.has(`${row},${column}`));
        element.append(cell);
      }
    }
  });
}

function parseCsv(text) {
  const [, ...rows] = text.trim().split("\n");
  return rows.map((row) => {
    const [pattern, label, generationValue, liveCells] = row.split(",");
    return { pattern, label, generation: Number(generationValue), population: Number(liveCells) };
  });
}

function renderPopulationChart(data) {
  const svg = document.querySelector("#population-chart");
  const width = 760;
  const height = 360;
  const margin = { top: 24, right: 28, bottom: 52, left: 58 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;
  const maximumGeneration = Math.max(...data.map((entry) => entry.generation));
  const maximumPopulation = Math.max(...data.map((entry) => entry.population));
  const styles = {
    block: { color: "#000000", dash: "none" },
    blinker: { color: "#6F6338", dash: "9 5" },
    glider: { color: "#14532d", dash: "3 4" },
    rPentomino: { color: "#9a3412", dash: "13 4 3 4" }
  };
  const x = (value) => margin.left + (value / maximumGeneration) * plotWidth;
  const y = (value) => margin.top + plotHeight - (value / maximumPopulation) * plotHeight;
  const createSvgElement = (name, attributes = {}) => {
    const element = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    return element;
  };

  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.replaceChildren();
  const title = createSvgElement("title", { id: "chart-title" });
  title.textContent = "Live-cell population over 128 generations";
  const description = createSvgElement("desc", { id: "chart-description" });
  description.textContent = "The block, blinker, and glider retain constant populations while the R-pentomino changes repeatedly. Population does not show shape or movement.";
  svg.append(title, description);

  for (let tick = 0; tick <= 4; tick += 1) {
    const generationTick = Math.round((maximumGeneration / 4) * tick);
    const populationTick = Math.round((maximumPopulation / 4) * tick);
    const vertical = createSvgElement("line", {
      x1: x(generationTick), y1: margin.top, x2: x(generationTick), y2: margin.top + plotHeight,
      class: "chart-gridline"
    });
    const horizontal = createSvgElement("line", {
      x1: margin.left, y1: y(populationTick), x2: margin.left + plotWidth, y2: y(populationTick),
      class: "chart-gridline"
    });
    const xLabel = createSvgElement("text", { x: x(generationTick), y: height - 22, class: "chart-label", "text-anchor": "middle" });
    xLabel.textContent = String(generationTick);
    const yLabel = createSvgElement("text", { x: margin.left - 12, y: y(populationTick) + 5, class: "chart-label", "text-anchor": "end" });
    yLabel.textContent = String(populationTick);
    svg.append(vertical, horizontal, xLabel, yLabel);
  }

  const xAxisLabel = createSvgElement("text", { x: margin.left + plotWidth / 2, y: height - 2, class: "chart-axis-title", "text-anchor": "middle" });
  xAxisLabel.textContent = "Generation";
  const yAxisLabel = createSvgElement("text", { x: 16, y: margin.top + plotHeight / 2, class: "chart-axis-title", transform: `rotate(-90 16 ${margin.top + plotHeight / 2})`, "text-anchor": "middle" });
  yAxisLabel.textContent = "Live cells";
  svg.append(xAxisLabel, yAxisLabel);

  for (const patternName of Object.keys(PATTERNS)) {
    const entries = data.filter((entry) => entry.pattern === patternName);
    const points = entries.map((entry) => `${x(entry.generation)},${y(entry.population)}`).join(" ");
    const line = createSvgElement("polyline", {
      points,
      fill: "none",
      stroke: styles[patternName].color,
      "stroke-width": patternName === "rPentomino" ? "3" : "2",
      "stroke-dasharray": styles[patternName].dash,
      "vector-effect": "non-scaling-stroke"
    });
    svg.append(line);
  }
}

async function loadChart() {
  const chartStatus = document.querySelector("#chart-status");
  try {
    const response = await fetch("data/pattern-populations.csv");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    renderPopulationChart(parseCsv(await response.text()));
    chartStatus.textContent = "Chart generated from the downloadable CSV.";
  } catch (error) {
    chartStatus.textContent = "The chart could not load. The data remains available through the CSV link.";
    console.error(error);
  }
}

startButton.addEventListener("click", () => running ? pause(true) : start());
stepButton.addEventListener("click", () => {
  pause();
  advance();
  announce(`Advanced to generation ${generation}.`);
});
resetButton.addEventListener("click", resetToSelectedPattern);
clearButton.addEventListener("click", clearGrid);
presetSelect.addEventListener("change", () => {
  selectedPattern = presetSelect.value;
  resetToSelectedPattern();
});

buildInteractiveGrid();
buildMiniGrids();
loadChart();
