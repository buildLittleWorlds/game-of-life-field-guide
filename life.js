export const DEFAULT_ROWS = 30;
export const DEFAULT_COLUMNS = 30;

export const PATTERNS = Object.freeze({
  block: Object.freeze({
    label: "Block",
    kind: "Still life",
    description: "Four cells that remain unchanged from one generation to the next.",
    cells: Object.freeze([[0, 0], [0, 1], [1, 0], [1, 1]])
  }),
  blinker: Object.freeze({
    label: "Blinker",
    kind: "Period-two oscillator",
    description: "Three cells that alternate between horizontal and vertical lines.",
    cells: Object.freeze([[0, 0], [0, 1], [0, 2]])
  }),
  glider: Object.freeze({
    label: "Glider",
    kind: "Spaceship",
    description: "Five cells that recover their shape one row and one column away after four generations.",
    cells: Object.freeze([[0, 1], [1, 2], [2, 0], [2, 1], [2, 2]])
  }),
  rPentomino: Object.freeze({
    label: "R-pentomino",
    kind: "Long-lived transient",
    description: "Five cells whose early generations repeatedly reorganize before eventually settling in an unbounded Life universe.",
    cells: Object.freeze([[0, 1], [0, 2], [1, 0], [1, 1], [2, 1]])
  })
});

export function createGrid(rows = DEFAULT_ROWS, columns = DEFAULT_COLUMNS) {
  return Array.from({ length: rows }, () => Array(columns).fill(0));
}

export function cloneGrid(grid) {
  return grid.map((row) => [...row]);
}

export function countNeighbors(grid, row, column) {
  let neighbors = 0;
  for (let rowOffset = -1; rowOffset <= 1; rowOffset += 1) {
    for (let columnOffset = -1; columnOffset <= 1; columnOffset += 1) {
      if (rowOffset === 0 && columnOffset === 0) continue;
      const candidateRow = row + rowOffset;
      const candidateColumn = column + columnOffset;
      if (
        candidateRow >= 0 &&
        candidateRow < grid.length &&
        candidateColumn >= 0 &&
        candidateColumn < grid[0].length
      ) {
        neighbors += grid[candidateRow][candidateColumn];
      }
    }
  }
  return neighbors;
}

export function nextGeneration(grid) {
  const rows = grid.length;
  const columns = grid[0].length;
  const next = createGrid(rows, columns);

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const neighbors = countNeighbors(grid, row, column);
      const alive = grid[row][column] === 1;
      next[row][column] = alive
        ? Number(neighbors === 2 || neighbors === 3)
        : Number(neighbors === 3);
    }
  }
  return next;
}

export function seedPattern(
  patternName,
  rows = DEFAULT_ROWS,
  columns = DEFAULT_COLUMNS,
  origin
) {
  const pattern = PATTERNS[patternName];
  if (!pattern) throw new Error(`Unknown pattern: ${patternName}`);

  const maximumRow = Math.max(...pattern.cells.map(([row]) => row));
  const maximumColumn = Math.max(...pattern.cells.map(([, column]) => column));
  const start = origin ?? [
    Math.floor((rows - maximumRow - 1) / 2),
    Math.floor((columns - maximumColumn - 1) / 2)
  ];
  const grid = createGrid(rows, columns);

  for (const [row, column] of pattern.cells) {
    const targetRow = start[0] + row;
    const targetColumn = start[1] + column;
    if (targetRow >= 0 && targetRow < rows && targetColumn >= 0 && targetColumn < columns) {
      grid[targetRow][targetColumn] = 1;
    }
  }
  return grid;
}

export function population(grid) {
  return grid.reduce(
    (total, row) => total + row.reduce((rowTotal, cell) => rowTotal + cell, 0),
    0
  );
}

export function liveCoordinates(grid) {
  const coordinates = [];
  for (let row = 0; row < grid.length; row += 1) {
    for (let column = 0; column < grid[0].length; column += 1) {
      if (grid[row][column]) coordinates.push([row, column]);
    }
  }
  return coordinates;
}

export function normalizeCoordinates(coordinates) {
  if (coordinates.length === 0) return [];
  const minimumRow = Math.min(...coordinates.map(([row]) => row));
  const minimumColumn = Math.min(...coordinates.map(([, column]) => column));
  return coordinates
    .map(([row, column]) => [row - minimumRow, column - minimumColumn])
    .sort(([rowA, columnA], [rowB, columnB]) => rowA - rowB || columnA - columnB);
}

export function generatePopulationSeries(
  patternName,
  generations,
  rows = 160,
  columns = 160
) {
  let grid = seedPattern(patternName, rows, columns);
  const series = [];
  for (let generation = 0; generation <= generations; generation += 1) {
    series.push({ pattern: patternName, generation, population: population(grid) });
    grid = nextGeneration(grid);
  }
  return series;
}

export function gridsEqual(first, second) {
  return first.length === second.length && first.every(
    (row, rowIndex) => row.every((cell, columnIndex) => cell === second[rowIndex][columnIndex])
  );
}
