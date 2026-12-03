/*
 * Seat — um assento do mapa (DESIGN.md 5.3), dentro de uma célula da grade.
 * Ocupado usa aria-disabled (e não disabled) para continuar alcançável pelas setas.
 * Props:
 *  - seatId: id do assento (ex.: "12C")
 *  - status: 'free' | 'occupied' | 'preferred' | 'selected'
 *  - locked: true quando o mapa está bloqueado (sem passageiro ou voo encerrado)
 *  - isActive: true para o assento que recebe o Tab (tabIndex 0)
 *  - aisleBefore: true para o primeiro assento depois do corredor
 *  - buttonRef: (elemento) => void, para o mapa mover o foco
 *  - onSelect: (seatId) => void
 *  - onFocus: (seatId) => void
 */
import { X } from 'lucide-react';
import './Seats.css';

const STATUS_TEXT = {
  free: 'livre',
  preferred: 'preferencial, livre',
  occupied: 'ocupado',
  selected: 'selecionado',
};

export default function Seat({ seatId, status, locked, isActive, aisleBefore, buttonRef, onSelect, onFocus }) {
  const isOccupied = status === 'occupied';
  const unavailable = isOccupied || locked;

  return (
    <div role="gridcell" className={`seat-map__cell${aisleBefore ? ' seat-map__cell--aisle' : ''}`}>
      <button
        ref={buttonRef}
        type="button"
        className={`seat seat--${status}`}
        tabIndex={isActive ? 0 : -1}
        aria-label={`Assento ${seatId}, ${STATUS_TEXT[status]}`}
        aria-disabled={unavailable || undefined}
        onClick={() => !unavailable && onSelect(seatId)}
        onFocus={() => onFocus(seatId)}
      >
        {isOccupied ? <X className="seat__icon" aria-hidden="true" /> : seatId}
      </button>
    </div>
  );
}
