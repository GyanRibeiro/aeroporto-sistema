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


// by:dev.rodrigo PR #1

//Input: passengers (array), flightCode (String)
//Output: Set Containing occupied seat IDs for that flight
function createOccupiedSet(passengers, flightCode) {
  const occupied = new Set ();

  for (const passenger of passengers) {
    if (passenger.flightCode === flightCode && passenger.seat !== null) {
      occupied.add (passenger.seat);
    }
}

  return occupied;
}

//input: occupied (Set), seatId (String, e.g.e "12C")
//output: (true if available, false if already occupied)
function isSeatAvailable(occupied, seatId) {
  return !occupied.has(seatId);
} 

module.exports = {
  buildSeatGrid,
  createOccupiedSet,
  isSeatAvailable,
};

// by:dev.rodrigo PR #2