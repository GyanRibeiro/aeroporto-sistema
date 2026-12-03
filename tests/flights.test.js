// Testes do Painel de voos — F2
// Rodar com: node tests/flights.test.js

const {
  buildFlightMap,
  getFlight,
  updateFlightStatus,
  listFlights,
  findRoutes,
} = require('../src/features/flights/index.js');
const { flights } = require('../src/data/mockData.js');

// cloneFlights() → array de voos
// Entrada: nenhuma
// Saída: cópia profunda de `flights`, para que cada teste tenha seu próprio Map e mutações
// feitas por updateFlightStatus em um teste não afetem os outros.
function cloneFlights() {
  return JSON.parse(JSON.stringify(flights));
}

// routeCities(route) → array de cidades
// Entrada: route (array de voos de uma rota retornada por findRoutes)
// Saída: lista de cidades visitadas na ordem (origin do primeiro voo + destination de cada voo)
function routeCities(route) {
  if (route.length === 0) return [];
  return [route[0].origin, ...route.map(function (f) { return f.destination; })];
}

// hasNoRepeatedCities(cities) → boolean
// Entrada: cities (array de strings)
// Saída: true se não há cidade repetida na lista
function hasNoRepeatedCities(cities) {
  return new Set(cities).size === cities.length;
}

// --- getFlight: busca existente e inexistente ---

const flightMap1 = buildFlightMap(cloneFlights());

const existingFlight = getFlight(flightMap1, 'LA3045');
console.assert(existingFlight !== null && existingFlight.code === 'LA3045', 'getFlight deveria encontrar o voo LA3045');

const missingFlight = getFlight(flightMap1, 'XX0000');
console.assert(missingFlight === null, 'getFlight deveria retornar null para código inexistente');

// --- updateFlightStatus: transição proibida ---

const flightMap2 = buildFlightMap(cloneFlights());

const boardingResult = updateFlightStatus(flightMap2, 'LA2001', 'boarding'); // LA2001 já está boarding no mock
console.assert(boardingResult.ok === false, 'updateFlightStatus deveria rejeitar status igual ao atual');

const forbiddenResult = updateFlightStatus(flightMap2, 'LA9001', 'boarding'); // LA9001 já partiu (departed)
console.assert(
  forbiddenResult.ok === false,
  'updateFlightStatus deveria rejeitar mudança de status em voo que já partiu'
);

const backwardsResult = updateFlightStatus(flightMap2, 'LA5010', 'on_time'); // LA5010 está delayed, não pode voltar
console.assert(
  backwardsResult.ok === false,
  'updateFlightStatus deveria rejeitar transição para trás (delayed → on_time)'
);

// --- listFlights: filtro + ordenação ---

const flightMap3 = buildFlightMap(cloneFlights());

const onTimeFlights = listFlights(flightMap3, { status: 'on_time', sortBy: 'asc' });
const allAreOnTime = onTimeFlights.every(function (f) { return f.status === 'on_time'; });
console.assert(allAreOnTime, 'listFlights deveria retornar apenas voos com status on_time');

const isSortedAsc = onTimeFlights.every(function (f, i) {
  return i === 0 || onTimeFlights[i - 1].departureTime <= f.departureTime;
});
console.assert(isSortedAsc, 'listFlights deveria ordenar os voos por departureTime em ordem crescente');

// --- findRoutes: SLZ → LIM sem cidades repetidas ---

const flightMap4 = buildFlightMap(cloneFlights());
const routes = findRoutes('SLZ', 'LIM', cloneFlights());

console.assert(routes.length > 0, 'findRoutes deveria encontrar ao menos uma rota de SLZ a LIM');

const allRoutesStartAndEndCorrectly = routes.every(function (route) {
  const cities = routeCities(route);
  return cities[0] === 'SLZ' && cities[cities.length - 1] === 'LIM';
});
console.assert(allRoutesStartAndEndCorrectly, 'toda rota encontrada deveria começar em SLZ e terminar em LIM');

const noRouteRepeatsCity = routes.every(function (route) {
  return hasNoRepeatedCities(routeCities(route));
});
console.assert(noRouteRepeatsCity, 'nenhuma rota encontrada deveria repetir uma cidade');

const noRouteExceedsMaxLegs = routes.every(function (route) {
  return route.length <= 3;
});
console.assert(noRouteExceedsMaxLegs, 'nenhuma rota deveria ter mais de 3 trechos');

console.log('Rotas SLZ → LIM encontradas:');
routes.forEach(function (route) {
  console.log('  ' + routeCities(route).join(' → '));
});

console.log('Testes de flights.test.js concluídos.');
