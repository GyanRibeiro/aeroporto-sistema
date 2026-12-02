const priorityLabels = {
  elderly: 'Prioridade · Idoso',
  pregnant: 'Prioridade · Gestante',
  disabled: 'Prioridade · PcD',
};

// Entrada: passageiro, opção de exibir documento e ações. Saída: cartão do passageiro.
export default function PassengerCard({ passenger, showDocument = false, children }) {
  const priority = priorityLabels[passenger.priority];

  return (
    <article className="passenger-card">
      <div className="passenger-details">
        <strong>{passenger.name}</strong>
        <span>Voo {passenger.flightCode}{showDocument && ` · ${passenger.document}`}</span>
      </div>
      <div className="passenger-actions">
        {priority && <span className="badge badge-priority">{priority}</span>}
        {children}
      </div>
    </article>
  );
}
