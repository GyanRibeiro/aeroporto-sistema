// Funções auxiliares para voos — usadas por F1, F3 e F4

// isFlightOpen(flight) → boolean
// Retorna true se o voo ainda aceita operações (não partiu e não foi cancelado)
function isFlightOpen(flight) {
  return flight.status !== 'departed' && flight.status !== 'cancelled';
}

module.exports = { isFlightOpen };
