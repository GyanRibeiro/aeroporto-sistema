// Rótulos em português dos status de voo (DESIGN.md 2.3), na ordem do fluxo do voo.
export const FLIGHT_STATUS_LABELS = {
  on_time: 'No horário',
  delayed: 'Atrasado',
  boarding: 'Embarcando',
  departed: 'Partiu',
  cancelled: 'Cancelado',
};

const STATUS_CODE_PATTERN = new RegExp(`\\b(${Object.keys(FLIGHT_STATUS_LABELS).join('|')})\\b`, 'g');

// Entrada: código de status (ex.: 'on_time'). Saída: rótulo em português ou o próprio código.
export function getFlightStatusLabel(status) {
  return FLIGHT_STATUS_LABELS[status] ?? status;
}

// Entrada: mensagem da lógica (ex.: "Voo LA3045 atualizado para boarding").
// Saída: a mesma mensagem, trocando só os códigos de status pelo rótulo em minúsculas
// (ex.: "Voo LA3045 atualizado para embarcando"). A lógica do grupo não é alterada.
export function translateFlightStatusMessage(message) {
  return message.replace(STATUS_CODE_PATTERN, (code) => FLIGHT_STATUS_LABELS[code].toLowerCase());
}
