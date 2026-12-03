/*
 * SeatSelectors — escolha do voo e do passageiro na aba Assentos (DESIGN.md 5.3).
 * Só aparecem passageiros do voo que já fizeram check-in.
 * Props:
 *  - flights: voos do estado compartilhado
 *  - flight: voo escolhido
 *  - passengers: passageiros com check-in no voo escolhido
 *  - passengerId: id do passageiro escolhido ('' quando nenhum)
 *  - onFlightChange: (código) => void
 *  - onPassengerChange: (id) => void
 */
import { Plane, User } from 'lucide-react';
import Card from '../../ui/Card.jsx';
import Select from '../../ui/Select.jsx';
import StatusBadge from '../../ui/StatusBadge.jsx';
import './Seats.css';

export default function SeatSelectors({ flights, flight, passengers, passengerId, onFlightChange, onPassengerChange }) {
  const flightOptions = flights.map((item) => ({
    value: item.code,
    label: `${item.code} · ${item.origin} → ${item.destination}`,
  }));
  const passengerOptions = passengers.map((item) => ({
    value: item.id,
    label: `${item.name} · ${item.seat ?? 'sem assento'}`,
  }));
  const hasPassengers = passengers.length > 0;

  return (
    <Card title="Voo e passageiro" action={<StatusBadge status={flight.status} />} className="seat-selectors">
      <div className="seat-selectors__fields">
        <Select
          id="seat-flight"
          label="Voo"
          icon={Plane}
          options={flightOptions}
          value={flight.code}
          onChange={(event) => onFlightChange(event.target.value)}
        />
        <Select
          id="seat-passenger"
          label="Passageiro"
          icon={User}
          options={passengerOptions}
          placeholder={hasPassengers ? undefined : 'Nenhum passageiro com check-in'}
          value={passengerId}
          disabled={!hasPassengers}
          helpText={hasPassengers ? undefined : 'Faça o check-in na aba Check-in para escolher assento.'}
          onChange={(event) => onPassengerChange(event.target.value)}
        />
      </div>
    </Card>
  );
}
