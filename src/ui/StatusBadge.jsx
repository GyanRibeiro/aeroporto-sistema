/*
 * StatusBadge — pílula de status com ponto colorido (DESIGN.md 2.3 e 3.5).
 * Props:
 *  - status: status de voo ('on_time' | 'delayed' | 'boarding' | 'departed' | 'cancelled').
 *    Define a cor e, se não houver children, o rótulo em português.
 *  - tone: cor para badges que não são de voo: 'success' | 'warning' | 'info' | 'neutral' |
 *    'error' | 'highlight' (laranja, ex.: "Prioridade"). Ignorado quando há status.
 *  - children: texto do badge (opcional quando há status)
 */
import { getFlightStatusLabel } from '../constants/flightStatus.js';
import './StatusBadge.css';

const TONE_BY_STATUS = {
  on_time: 'success',
  delayed: 'warning',
  boarding: 'info',
  departed: 'neutral',
  cancelled: 'error',
};

export default function StatusBadge({ status, tone = 'neutral', className = '', children }) {
  const resolvedTone = status ? TONE_BY_STATUS[status] ?? 'neutral' : tone;

  return (
    <span className={`status-badge status-badge--${resolvedTone} ${className}`.trim()}>
      <span className="status-badge__dot" aria-hidden="true" />
      {children ?? getFlightStatusLabel(status)}
    </span>
  );
}
