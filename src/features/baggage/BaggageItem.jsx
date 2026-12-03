/*
 * BaggageItem — uma mala da pilha do porão (DESIGN.md 5.4): etiqueta em mono,
 * passageiro e peso. A mala do topo é destacada com o badge "Próxima a sair".
 * Props:
 *  - bag: { tag, passengerId, weightKg }
 *  - passengerName: nome do passageiro dono da mala
 *  - isTop: true para a mala do topo da pilha
 */
import { Luggage } from 'lucide-react';
import StatusBadge from '../../ui/StatusBadge.jsx';
import './Baggage.css';

export default function BaggageItem({ bag, passengerName, isTop }) {
  return (
    <div className={`baggage-item${isTop ? ' baggage-item--top' : ''}`}>
      <Luggage className="baggage-item__icon" aria-hidden="true" />
      <div className="baggage-item__info">
        <span className="text-mono">{bag.tag}</span>
        <span className="text-caption text-muted">{passengerName}</span>
      </div>
      <span className="baggage-item__weight">{bag.weightKg.toLocaleString('pt-BR')} kg</span>
      {isTop && <StatusBadge tone="highlight">Próxima a sair</StatusBadge>}
    </div>
  );
}
