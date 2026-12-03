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

// Input: passengers (array), flightCode (string)
// Output: Set containing occupied seat IDs for that flight
function createOccupiedSet(passengers, flightCode) {
  const occupied = new Set();

  for (const passenger of passengers) {
    if (passenger.flightCode === flightCode && passenger.seat !== null) {
      occupied.add(passenger.seat);
    }
  }

  return occupied;
}

// Input: occupied (Set), seatId (string, e.g. "12C")
// Output: boolean (true if available, false if already occupied)
function isSeatAvailable(occupied, seatId) {
  return !occupied.has(seatId);
}

// Input: occupied (Set), passenger (object)
// Output: nothing (removes current seat from Set and sets passenger.seat = null)
function releaseSeat(occupied, passenger) {
  if (passenger.seat !== null) {
    occupied.delete(passenger.seat);
    passenger.seat = null;
  }
}

// Input: occupied (Set), passenger (object), seatId (string, e.g. "2A")
// Output: { ok: boolean, message: string }
function assignSeat(occupied, passenger, seatId) {
  if (!passenger.checkedIn) {
    return {
      ok: false,
      message: 'Passageiro precisa fazer check-in antes de escolher assento.',
    };
  }

  if (passenger.seat !== seatId && !isSeatAvailable(occupied, seatId)) {
    return {
      ok: false,
      message: 'Este assento já está ocupado.',
    };
  }

  const rowNumber = parseInt(seatId, 10);
  if (rowNumber >= 1 && rowNumber <= 3 && passenger.priority === 'none') {
    return {
      ok: false,
      message: 'Fileiras 1 a 3 são exclusivas para passageiros prioritários.',
    };
  }

  releaseSeat(occupied, passenger);
  occupied.add(seatId);
  passenger.seat = seatId;

  return {
    ok: true,
    message: `Assento ${seatId} reservado com sucesso.`,
  };
}

// Input: grid (array of arrays of seat IDs), occupied (Set)
// Output: number of available seats
function countAvailableSeats(grid, occupied) {
  let available = 0;

  for (const row of grid) {
    for (const seatId of row) {
      if (isSeatAvailable(occupied, seatId)) {
        available++;
      }
    }
  }

  return available;
}

module.exports = {
  buildSeatGrid,
  createOccupiedSet,
  isSeatAvailable,
  releaseSeat,
  assignSeat,
  countAvailableSeats,
};

// by:dev.rodrigo Commit #4