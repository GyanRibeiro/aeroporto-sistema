/*
 * SeatLegend — legenda dos estados do assento (DESIGN.md 5.3).
 * Props: nenhuma.
 */
import { X } from 'lucide-react';
import './Seats.css';

const LEGEND = [
  { status: 'free', label: 'Livre' },
  { status: 'preferred', label: 'Preferencial (fileiras 1 a 3)' },
  { status: 'selected', label: 'Selecionado' },
  { status: 'occupied', label: 'Ocupado' },
];

export default function SeatLegend() {
  return (
    <ul className="seat-legend" aria-label="Legenda do mapa">
      {LEGEND.map(({ status, label }) => (
        <li key={status} className="seat-legend__item">
          <span className={`seat seat--${status} seat-legend__swatch`} aria-hidden="true">
            {status === 'occupied' && <X className="seat__icon" />}
          </span>
          {label}
        </li>
      ))}
    </ul>
  );
}
