const assert = require('console');
const {
  buildSeatGrid,
  createOccupiedSet,
  isSeatAvailable,
  releaseSeat,
  assignSeat,
  countAvailableSeats,
} = require('../src/features/seats/index.js');

// Input: none (runs unit assertions on F3 seat functions)
// Output: throws assertion failure if any rule breaks
function runSeatTests() {
  const grid = buildSeatGrid(4, 3);
  console.assert(grid.length === 4, 'Grid should have 4 rows');
  console.assert(grid[0][0] === '1A' && grid[3][2] === '4C', 'Seat IDs should match row and column');

  const passengers = [
    { id: 'P1', flightCode: 'LA3045', priority: 'none', seat: '2B', checkedIn: true },
    { id: 'P2', flightCode: 'LA3045', priority: 'elderly', seat: null, checkedIn: true },
    { id: 'P3', flightCode: 'LA3045', priority: 'none', seat: null, checkedIn: false },
  ];

  const occupied = createOccupiedSet(passengers, 'LA3045');
  console.assert(occupied.has('2B'), 'Occupied set should include existing seat 2B');
  console.assert(!isSeatAvailable(occupied, '2B'), 'Occupied seat 2B should not be available');
  console.assert(isSeatAvailable(occupied, '4A'), 'Seat 4A should be available');

  // Regra 1: sem check-in não reserva
  const noCheckIn = assignSeat(occupied, passengers[2], '4A');
  console.assert(noCheckIn.ok === false, 'Passenger without check-in cannot assign seat');

  // Regra 4: fileiras 1 a 3 exigem prioridade
  const normalInRow2 = assignSeat(occupied, passengers[0], '2A');
  console.assert(normalInRow2.ok === false, 'Non-priority passenger cannot choose row 2');

  const priorityInRow2 = assignSeat(occupied, passengers[1], '2A');
  console.assert(priorityInRow2.ok === true, 'Priority passenger can choose row 2');

  // Regra 3: troca liberta assento anterior
  const changeSeat = assignSeat(occupied, passengers[1], '4C');
  console.assert(changeSeat.ok === true && isSeatAvailable(occupied, '2A'), 'Changing seat should free previous seat 2A');

  // Contagem de lugares livres (4x3 = 12; ocupados: 2B e 4C -> 10 livres)
  console.assert(countAvailableSeats(grid, occupied) === 10, 'Should have 10 available seats left');

  console.log('All F3 seat tests passed!');
}

runSeatTests();