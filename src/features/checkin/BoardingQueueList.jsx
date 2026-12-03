import PassengerCard from './PassengerCard.jsx';

// Entrada: passageiros em ordem de embarque e mensagem de chamada. Saída: lista ou aviso de fila vazia.
export default function BoardingQueueList({ passengers, emptyMessage }) {
  if (passengers.length === 0) {
    return <p className="empty-queue" role="status">{emptyMessage || 'Fila vazia'}</p>;
  }

  return (
    <ol className="boarding-list" aria-label="Ordem de embarque">
      {passengers.map((passenger) => (
        <li key={passenger.id}>
          <PassengerCard passenger={passenger} />
        </li>
      ))}
    </ol>
  );
}
