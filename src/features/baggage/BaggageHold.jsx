/*
 * BaggageHold — card "Porão do voo" (DESIGN.md 5.4): malas empilhadas do topo para a base,
 * totais e botões "Descarregar" e "Desfazer último".
 * Props:
 *  - flight: voo escolhido
 *  - hold: malas do porão, do topo para a base (saída de getHold)
 *  - totals: { count, totalWeightKg } (saída de getHoldTotals)
 *  - passengers: passageiros (para mostrar o nome do dono de cada mala)
 *  - canUndo: habilita "Desfazer último"
 *  - feedback: { ok, message, otherFlight, id } ou null
 *  - onUnload / onUndo / onCloseFeedback: ações
 */
import { Luggage, PackageOpen, Undo2 } from 'lucide-react';
import Alert from '../../ui/Alert.jsx';
import Button from '../../ui/Button.jsx';
import Card from '../../ui/Card.jsx';
import EmptyState from '../../ui/EmptyState.jsx';
import BaggageItem from './BaggageItem.jsx';
import './Baggage.css';

export default function BaggageHold({ flight, hold, totals, passengers, canUndo, feedback, onUnload, onUndo, onCloseFeedback }) {
  const nameOf = (id) => passengers.find((passenger) => passenger.id === id)?.name ?? id;
  const unloadHint = hold.length === 0
    ? 'O porão deste voo está vazio.'
    : flight.status !== 'departed' && 'A descarga começa depois que o voo partir.';

  return (
    <Card title={`Porão do voo ${flight.code}`} className="baggage-hold">
      <p className="baggage-hold__totals">
        Malas no porão: <strong>{totals.count}</strong> · Peso total: <strong>{totals.totalWeightKg.toLocaleString('pt-BR')} kg</strong>
      </p>

      {hold.length === 0 ? (
        <EmptyState icon={Luggage} title="Porão vazio" description="Nenhuma mala despachada neste voo." />
      ) : (
        <ol className="baggage-stack" aria-label="Malas no porão, do topo para a base">
          {hold.map((bag, index) => (
            <li key={bag.tag}>
              <BaggageItem bag={bag} passengerName={nameOf(bag.passengerId)} isTop={index === 0} />
            </li>
          ))}
        </ol>
      )}

      {feedback && (
        <Alert key={feedback.id} variant={feedback.ok ? 'success' : 'error'} onClose={onCloseFeedback}>
          {feedback.message}
          {feedback.otherFlight && <span className="baggage-hold__note"> (mala do voo {feedback.otherFlight})</span>}
        </Alert>
      )}

      <div className="baggage-hold__actions">
        <Button
          variant="secondary"
          icon={PackageOpen}
          disabled={Boolean(unloadHint)}
          aria-describedby={unloadHint ? 'unload-hint' : undefined}
          onClick={onUnload}
        >
          Descarregar
        </Button>
        <Button variant="ghost" icon={Undo2} disabled={!canUndo} onClick={onUndo}>
          Desfazer último
        </Button>
      </div>
      {unloadHint && <p id="unload-hint" className="baggage-hold__hint text-caption">{unloadHint}</p>}
    </Card>
  );
}
