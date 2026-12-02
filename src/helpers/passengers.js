// Funções auxiliares para passageiros — usadas por F1, F3 e F4

// findPassengerById(passengers, id) → passageiro ou null
function findPassengerById(passengers, id) {
  return passengers.find(function (p) { return p.id === id; }) || null;
}

// findPassengerByDocument(passengers, doc) → passageiro ou null
function findPassengerByDocument(passengers, doc) {
  return passengers.find(function (p) { return p.document === doc; }) || null;
}

// isPriorityPassenger(passenger) → boolean
// Retorna true se o passageiro tem prioridade de embarque
function isPriorityPassenger(passenger) {
  return passenger.priority !== 'none';
}

module.exports = { findPassengerById, findPassengerByDocument, isPriorityPassenger };
