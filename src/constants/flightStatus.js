// Rótulos em português dos status de voo (DESIGN.md 2.3), na ordem do fluxo do voo.
export const FLIGHT_STATUS_LABELS = {
  on_time: 'No horário',
  delayed: 'Atrasado',
  boarding: 'Embarcando',
  departed: 'Partiu',
  cancelled: 'Cancelado',
};

// Entrada: código de status (ex.: 'on_time'). Saída: rótulo em português ou o próprio código.
export function getFlightStatusLabel(status) {
  return FLIGHT_STATUS_LABELS[status] ?? status;
}
