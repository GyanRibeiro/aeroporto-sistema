/*
 * PassengerCard — cartão do passageiro (DESIGN.md 5.2): nome em H3, voo e documento
 * em Caption (documento em mono) e badge laranja quando o passageiro é prioritário.
 * Props:
 *  - passenger: passageiro do mock
 *  - showDocument: exibe o documento ao lado do voo (padrão false)
 *  - headingLevel: nível do título com o nome (padrão 3)
 *  - children: ações e badges extras, exibidos à direita (ex.: "Check-in feito", botão)
 */
import StatusBadge from '../../ui/StatusBadge.jsx';
import './CheckIn.css';

const priorityLabels = {
  elderly: 'Prioridade · Idoso',
  pregnant: 'Prioridade · Gestante',
  disabled: 'Prioridade · PcD',
};

// Entrada: passageiro, opção de exibir documento e ações. Saída: cartão do passageiro.
export default function PassengerCard({ passenger, showDocument = false, headingLevel = 3, children }) {
  const priority = priorityLabels[passenger.priority];
  const Heading = `h${headingLevel}`;

  return (
    <article className="passenger-card">
      <div className="passenger-card__details">
        <Heading className="passenger-card__name">{passenger.name}</Heading>
        <p className="passenger-card__meta text-caption">
          Voo <span className="passenger-card__code">{passenger.flightCode}</span>
          {showDocument && (
            <>
              {' · '}
              <span className="passenger-card__code">{passenger.document}</span>
            </>
          )}
        </p>
      </div>
      <div className="passenger-card__actions">
        {priority && <StatusBadge tone="highlight">{priority}</StatusBadge>}
        {children}
      </div>
    </article>
  );
}
