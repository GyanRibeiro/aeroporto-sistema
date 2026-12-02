// Funcionalidade 2 — Painel de voos — F2

const { isFlightOpen } = require('../../helpers/flights');

// Transições de status permitidas para cada status atual.
// Ordem: on_time → delayed (opcional) → boarding → departed.
// cancelled é permitido a partir de qualquer status aberto (antes de departed).
const ALLOWED_TRANSITIONS = {
  on_time: ['delayed', 'boarding', 'cancelled'],
  delayed: ['boarding', 'cancelled'],
  boarding: ['departed', 'cancelled'],
  departed: [],
  cancelled: [],
};

// buildFlightMap(flights) → Map (code → flight)
// Entrada: flights (array de voos do mockData)
// Saída: Map onde a chave é flight.code e o valor é o objeto voo. Complexidade O(n).
function buildFlightMap(flights) {
  const flightMap = new Map();
  for (const flight of flights) {
    flightMap.set(flight.code, flight);
  }
  return flightMap;
}

// getFlight(flightMap, code) → voo ou null
// Entrada: flightMap (Map code → voo), code (string)
// Saída: o voo correspondente ao código, ou null se não existir. Complexidade O(1).
function getFlight(flightMap, code) {
  return flightMap.get(code) || null;
}

// updateFlightStatus(flightMap, code, newStatus) → { ok, message }
// Entrada: flightMap (Map code → voo), code (string), newStatus (string)
// Saída: { ok: true, message } se a transição foi aplicada, ou { ok: false, message } se o voo
// não existe, já é final (departed/cancelled) ou a transição não é permitida.
function updateFlightStatus(flightMap, code, newStatus) {
  const flight = getFlight(flightMap, code);
  if (!flight) {
    return { ok: false, message: 'Voo não encontrado' };
  }

  if (!isFlightOpen(flight)) {
    return { ok: false, message: 'Voo ' + code + ' já partiu ou foi cancelado e não pode mudar de status' };
  }

  const allowed = ALLOWED_TRANSITIONS[flight.status] || [];
  if (!allowed.includes(newStatus)) {
    return { ok: false, message: 'Transição não permitida: ' + flight.status + ' → ' + newStatus };
  }

  flight.status = newStatus;
  return { ok: true, message: 'Voo ' + code + ' atualizado para ' + newStatus };
}

// listFlights(flightMap, { status, sortBy }) → array de voos
// Entrada: flightMap (Map code → voo), options.status (string, opcional — filtra por esse status),
// options.sortBy ('asc' ou 'desc', opcional, padrão 'asc' — ordena por departureTime)
// Saída: array de voos filtrado e ordenado por horário de partida. Complexidade O(n log n).
function listFlights(flightMap, options) {
  const status = options && options.status;
  const sortBy = (options && options.sortBy) || 'asc';

  let result = Array.from(flightMap.values());
  if (status) {
    result = result.filter(function (flight) { return flight.status === status; });
  }

  result.sort(function (a, b) {
    if (sortBy === 'desc') {
      return b.departureTime.localeCompare(a.departureTime);
    }
    return a.departureTime.localeCompare(b.departureTime);
  });

  return result;
}

module.exports = { buildFlightMap, getFlight, updateFlightStatus, listFlights };
