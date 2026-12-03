const {
  buildSeatGrid,
  createOccupiedSet,
  isSeatAvailable,
  releaseSeat,
  assignSeat,
  countAvailableSeats,
} = require('../src/features/seats/index.js');

let failures = 0;

// Input: condition (boolean), message (string)
// Output: nothing (logs with console.assert and counts the failure)
function check(condition, message) {
  console.assert(condition, message);
  if (!condition) failures++;
}

// Input: none (runs unit assertions on F3 seat functions)
// Output: nothing (prints summary and sets exit code 1 if any test failed)
function runSeatTests() {
  const grid = buildSeatGrid(4, 3);
  check(grid.length === 4, 'Grid should have 4 rows');
  check(grid[0][0] === '1A' && grid[3][2] === '4C', 'Seat IDs should match row and column');

  const passengers = [
    { id: 'P1', flightCode: 'LA3045', priority: 'none', seat: '4B', checkedIn: true },
    { id: 'P2', flightCode: 'LA3045', priority: 'elderly', seat: null, checkedIn: true },
    { id: 'P3', flightCode: 'LA3045', priority: 'none', seat: null, checkedIn: false },
  ];

  const occupied = createOccupiedSet(passengers, 'LA3045');
  check(occupied.has('4B'), 'Occupied set should include existing seat 4B');
  check(!isSeatAvailable(occupied, '4B'), 'Occupied seat 4B should not be available');
  check(isSeatAvailable(occupied, '4A'), 'Seat 4A should be available');

  // Regra 1: sem check-in não reserva
  const noCheckIn = assignSeat(occupied, passengers[2], '4A');
  check(noCheckIn.ok === false && occupied.size === 1, 'Passenger without check-in cannot assign seat');

  // Regra 2: assento ocupado por outra pessoa
  const taken = assignSeat(occupied, passengers[1], '4B');
  check(taken.ok === false && passengers[1].seat === null, 'Occupied seat cannot be chosen by another passenger');

  // Regra 4: fileiras 1 a 3 exigem prioridade
  const normalInRow2 = assignSeat(occupied, passengers[0], '2A');
  check(normalInRow2.ok === false && passengers[0].seat === '4B', 'Non-priority cannot choose row 2 and keeps current seat');
  const normalInRow3 = assignSeat(occupied, passengers[0], '3C');
  check(normalInRow3.ok === false, 'Row 3 is still preferential');

  const priorityInRow2 = assignSeat(occupied, passengers[1], '2A');
  check(priorityInRow2.ok === true, 'Priority passenger can choose row 2');

  // Regra 3: troca libera o assento anterior
  const changeSeat = assignSeat(occupied, passengers[1], '4C');
  check(changeSeat.ok === true && isSeatAvailable(occupied, '2A') && passengers[1].seat === '4C', 'Changing seat should free previous seat 2A');

  // releaseSeat
  releaseSeat(occupied, passengers[1]);
  check(isSeatAvailable(occupied, '4C') && passengers[1].seat === null, 'releaseSeat should free the seat and clear passenger.seat');
  assignSeat(occupied, passengers[1], '4C');

  // Contagem (4x3 = 12; ocupados: 4B e 4C, então 10 livres)
  check(countAvailableSeats(grid, occupied) === 10, 'Should have 10 available seats left');

  if (failures === 0) {
    console.log('All F3 seat tests passed!');
  } else {
    console.log(`${failures} F3 test(s) failed`);
    process.exitCode = 1;
  }
}

runSeatTests();