// Funcionalidade 1 — Check-in e fila de embarque
const { flights, passengers } = require('../../data/mockData.js');
const { isFlightOpen } = require('../../helpers/flights.js');
const {
  findPassengerById,
  findPassengerByDocument,
  isPriorityPassenger,
} = require('../../helpers/passengers.js');
const { createQueue, enqueue, dequeue, isEmpty, toArray } = require('../../structures/queue.js');

const queuesByFlight = {};

for (const flight of flights) {
  queuesByFlight[flight.code] = { priority: createQueue(), regular: createQueue() };
}

// Entrada: ID do passageiro. Saída: resultado do check-in com ok e message.
function checkInPassenger(passengerId) {
  const passenger = findPassengerById(passengers, passengerId);

  if (!passenger) {
    return { ok: false, message: 'Passageiro não encontrado.' };
  }

  const flight = flights.find((item) => item.code === passenger.flightCode);

  if (!flight || !isFlightOpen(flight)) {
    return { ok: false, message: 'O voo não está aberto para check-in.' };
  }

  if (passenger.checkedIn) {
    return { ok: false, message: 'Este passageiro já fez check-in.' };
  }

  const queues = queuesByFlight[flight.code];
  const queue = isPriorityPassenger(passenger) ? queues.priority : queues.regular;

  passenger.checkedIn = true;
  enqueue(queue, passenger);
  return { ok: true, message: 'Check-in realizado. Passageiro na fila de embarque.' };
}

// Entrada: código do voo. Saída: próximo passageiro chamado ou null.
function callNextPassenger(flightCode) {
  const flight = flights.find((item) => item.code === flightCode);

  if (!flight || flight.status !== 'boarding') {
    return null;
  }

  const { priority, regular } = queuesByFlight[flightCode];
  return dequeue(isEmpty(priority) ? regular : priority);
}

// Entrada: código do voo. Saída: array da fila com prioritários primeiro.
function getBoardingLine(flightCode) {
  if (!Object.hasOwn(queuesByFlight, flightCode)) {
    return [];
  }

  const { priority, regular } = queuesByFlight[flightCode];
  return [...toArray(priority), ...toArray(regular)];
}

// Entrada: trecho de um nome ou documento completo. Saída: passageiros encontrados.
function searchPassengers(query) {
  const search = query.trim().toLowerCase();

  if (!search) {
    return [];
  }

  const byDocument = findPassengerByDocument(passengers, search);

  if (byDocument) {
    return [byDocument];
  }

  if (/^\d{11}$/.test(search)) {
    const formatted = search.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4');
    const byDigits = findPassengerByDocument(passengers, formatted);
    return byDigits ? [byDigits] : [];
  }

  const name = normalizeName(search);
  return name ? passengers.filter((passenger) => normalizeName(passenger.name).includes(name)) : [];
}

// Entrada: nome ou trecho de nome. Saída: texto em minúsculas e sem acentos.
function normalizeName(name) {
  return name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

module.exports = { checkInPassenger, callNextPassenger, getBoardingLine, searchPassengers };
