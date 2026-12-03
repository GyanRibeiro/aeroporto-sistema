/*
 * FlightRow — linha da tabela do Painel de voos (DESIGN.md 5.1): Voo, Rota, Partida,
 * Portão, Status e Ação. No mobile, o CSS transforma a linha em card empilhado.
 * Props:
 *  - flight: voo do mock
 *  - onStatusChange: (code, newStatus) => void
 */
import { FLIGHT_STATUS_LABELS } from '../../constants/flightStatus.js';
import { getCityName } from '../../constants/cities.js';
import formatHelpers from '../../helpers/format.js';
import flightHelpers from '../../helpers/flights.js';
import Select from '../../ui/Select.jsx';
import StatusBadge from '../../ui/StatusBadge.jsx';
import './FlightBoard.css';

const { formatTime } = formatHelpers;
const { isFlightOpen } = flightHelpers;

export default function FlightRow({ flight, onStatusChange }) {
  const isOpen = isFlightOpen(flight);
  const statusOptions = Object.entries(FLIGHT_STATUS_LABELS)
    .filter(([value]) => value !== flight.status)
    .map(([value, label]) => ({ value, label }));

  return (
    <tr className="flight-row">
      <th scope="row" data-label="Voo" className="flight-row__code">
        <span className="text-mono">{flight.code}</span>
      </th>
      <td data-label="Rota">
        <span className="flight-row__route">
          {flight.origin}
          <span aria-hidden="true"> → </span>
          <span className="visually-hidden"> para </span>
          {flight.destination}
        </span>
        <span className="flight-row__cities text-caption text-muted">
          {getCityName(flight.origin)} – {getCityName(flight.destination)}
        </span>
      </td>
      <td data-label="Partida">{formatTime(flight.departureTime)}</td>
      <td data-label="Portão">{flight.gate}</td>
      <td data-label="Status">
        <StatusBadge status={flight.status} />
      </td>
      <td data-label="Ação" className="flight-row__action">
        <Select
          id={`flight-status-${flight.code}`}
          label={`Alterar status do voo ${flight.code}`}
          hideLabel
          placeholder={isOpen ? 'Alterar status' : 'Voo encerrado'}
          options={statusOptions}
          value=""
          disabled={!isOpen}
          onChange={(event) => onStatusChange(flight.code, event.target.value)}
        />
      </td>
    </tr>
  );
}
