// Funcionalidade 2 — Painel de voos — F2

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

module.exports = { buildFlightMap, getFlight };
