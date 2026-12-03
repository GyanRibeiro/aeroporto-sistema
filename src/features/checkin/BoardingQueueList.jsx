/*
 * BoardingQueueList — fila de embarque numerada, prioritários primeiro (DESIGN.md 5.2).
 * Props:
 *  - passengers: passageiros em ordem de embarque
 *  - emptyMessage: frase exibida quando a fila está vazia (opcional)
 */
import { Inbox } from 'lucide-react';
import EmptyState from '../../ui/EmptyState.jsx';
import PassengerCard from './PassengerCard.jsx';
import './CheckIn.css';

// Entrada: passageiros em ordem de embarque e mensagem de chamada. Saída: lista ou aviso de fila vazia.
export default function BoardingQueueList({ passengers, emptyMessage }) {
  if (passengers.length === 0) {
    return (
      <div role="status">
        <EmptyState
          icon={Inbox}
          title="Fila vazia"
          description={emptyMessage || 'Nenhum passageiro aguardando embarque neste voo.'}
        />
      </div>
    );
  }

  return (
    <ol className="boarding-queue" aria-label="Ordem de embarque">
      {passengers.map((passenger) => (
        <li key={passenger.id} className="boarding-queue__item">
          <PassengerCard passenger={passenger} />
        </li>
      ))}
    </ol>
  );
}
