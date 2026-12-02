// Funções auxiliares de formatação — usadas por F2 e F4

// formatTime(isoString) → "08:30"
// Exemplo: "2026-12-05T08:30" → "08:30"
function formatTime(isoString) {
  return isoString.split('T')[1];
}

// generateBaggageTag(counter) → "BAG-0001"
// Exemplo: 1 → "BAG-0001", 12 → "BAG-0012"
function generateBaggageTag(counter) {
  return 'BAG-' + String(counter).padStart(4, '0');
}

module.exports = { formatTime, generateBaggageTag };
