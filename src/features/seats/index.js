// Funcionalidade 3 — Seleção de assentos

const SEAT_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

// Input: rows (number), seatsPerRow (number)
// Output: array of arrays of seat IDs (e.g. [["1A", "1B"], ["2A", "2B"]])
function buildSeatGrid(rows, seatsPerRow) {
  const grid = [];

  for (let row = 1; row <= rows; row++) {
    const rowSeats = [];

    for (let col = 0; col < seatsPerRow; col++) {
      rowSeats.push(`${row}${SEAT_LETTERS[col]}`);
    }

    grid.push(rowSeats);
  }

  return grid;
}

module.exports = {
  buildSeatGrid,
};

// by:dev.rodrigo