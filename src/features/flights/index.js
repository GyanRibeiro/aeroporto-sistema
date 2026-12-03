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

// Número máximo de trechos (voos) permitidos em uma rota.
const MAX_LEGS = 3;

// findRoutes(origin, destination, flights, path, visited) → array de rotas (cada rota é um array de voos)
// Entrada: origin (string, cidade atual), destination (string), flights (array de voos), path (array
// de voos já usados na rota, padrão []), visited (Set de cidades já percorridas, padrão new Set())
// Saída: array com todas as rotas possíveis de origin até destination, cada rota sendo o array de
// voos (objetos do mock) usados. Ignora voos não abertos (isFlightOpen), sem repetir cidade e com
// no máximo MAX_LEGS trechos. Recursiva — complexidade O(ramos explorados).
function findRoutes(origin, destination, flights, path = [], visited = new Set()) {
  // Caso base: chegou ao destino — essa rota está completa.
  if (origin === destination) {
    return [path];
  }

  // Caso base: já usou o máximo de trechos e não chegou ao destino — essa rota não serve.
  const legsUsed = path.length;
  if (legsUsed >= MAX_LEGS) {
    return [];
  }

  const currentVisited = new Set(visited);
  currentVisited.add(origin);

  let routes = [];
  for (const flight of flights) {
    if (!isFlightOpen(flight)) continue;
    if (flight.origin !== origin) continue;
    if (currentVisited.has(flight.destination)) continue;

    const nextPath = path.concat([flight]);
    const subRoutes = findRoutes(flight.destination, destination, flights, nextPath, currentVisited);
    routes = routes.concat(subRoutes);
  }

  return routes;
}

module.exports = { buildFlightMap, getFlight, updateFlightStatus, listFlights, findRoutes };
