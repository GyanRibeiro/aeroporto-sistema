/*
 * FlightBoard — card "Painel de voos" (DESIGN.md 5.1): filtros de status e ordenação,
 * tabela de voos e troca de status com feedback no Alert.
 * A mensagem da lógica é mostrada como veio, só com os códigos de status em português.
 * Props: nenhuma (lê e atualiza o estado compartilhado via useAirport).
 */
import { useMemo, useState } from 'react';
import { PlaneTakeoff } from 'lucide-react';
import { FLIGHT_STATUS_LABELS, translateFlightStatusMessage } from '../../constants/flightStatus.js';
import { useAirport } from '../../state/AirportContext.jsx';
import Alert from '../../ui/Alert.jsx';
import Card from '../../ui/Card.jsx';
import EmptyState from '../../ui/EmptyState.jsx';
import Select from '../../ui/Select.jsx';
import flightsFeature from './index.js';
import FlightRow from './FlightRow.jsx';
import './FlightBoard.css';

const { listFlights, updateFlightStatus } = flightsFeature;

const STATUS_FILTER_OPTIONS = [
  { value: '', label: 'Todos' },
  ...Object.entries(FLIGHT_STATUS_LABELS).map(([value, label]) => ({ value, label })),
];
const CLOSED_STATUSES = ['departed', 'cancelled'];
const SORT_OPTIONS = [
  { value: 'asc', label: 'Horário crescente' },
  { value: 'desc', label: 'Horário decrescente' },
];

export default function FlightBoard() {
  const { flightMap, refresh } = useAirport();
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('asc');
  const [feedback, setFeedback] = useState(null);

  const flights = useMemo(
    () => listFlights(flightMap, { status: statusFilter, sortBy }),
    [flightMap, statusFilter, sortBy],
  );

  // Entrada: código do voo e novo status. Saída: nenhuma. Chama a lógica, atualiza o estado e mostra o resultado.
  // Se a linha some (filtro) ou o select fica desabilitado (voo encerrado), o foco vai para o filtro de status.
  function handleStatusChange(code, newStatus) {
    const result = updateFlightStatus(flightMap, code, newStatus);
    refresh();
    setFeedback({ ok: result.ok, message: translateFlightStatusMessage(result.message), id: Date.now() });

    const rowLeavesList = Boolean(statusFilter) && newStatus !== statusFilter;
    const rowGetsLocked = CLOSED_STATUSES.includes(newStatus);
    if (result.ok && (rowLeavesList || rowGetsLocked)) {
      document.getElementById('flight-filter-status')?.focus();
    }
  }

  return (
    <Card title="Painel de voos" className="flight-board">
      <div className="flight-board__filters">
        <Select
          id="flight-filter-status"
          label="Status"
          options={STATUS_FILTER_OPTIONS}
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        />
        <Select
          id="flight-filter-sort"
          label="Ordenar por"
          options={SORT_OPTIONS}
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        />
      </div>

      {feedback && (
        <Alert key={feedback.id} variant={feedback.ok ? 'success' : 'error'} onClose={() => setFeedback(null)}>
          {feedback.message}
        </Alert>
      )}

      {flights.length === 0 ? (
        <EmptyState icon={PlaneTakeoff} title="Nenhum voo com este status" description="Escolha outro filtro de status." />
      ) : (
        <div className="flight-board__table-wrapper">
          <table className="flight-board__table">
            <caption className="visually-hidden">Voos do dia, com status e ação para alterar o status</caption>
            <thead>
              <tr>
                <th scope="col">Voo</th>
                <th scope="col">Rota</th>
                <th scope="col">Partida</th>
                <th scope="col">Portão</th>
                <th scope="col">Status</th>
                <th scope="col">Ação</th>
              </tr>
            </thead>
            <tbody>
              {flights.map((flight) => (
                <FlightRow key={flight.code} flight={flight} onStatusChange={handleStatusChange} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
