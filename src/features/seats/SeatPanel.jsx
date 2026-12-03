/*
 * SeatPanel — painel lateral da aba Assentos (DESIGN.md 5.3): legenda, assento atual,
 * assentos livres, mensagem da lógica e botões "Confirmar" e "Liberar assento".
 * Props:
 *  - currentSeat: assento confirmado do passageiro (ou null)
 *  - pendingSeat: assento escolhido no mapa e ainda não confirmado (ou null)
 *  - available: quantidade de assentos livres
 *  - canConfirm / canRelease: habilitam os botões
 *  - hint: texto de ajuda sob os botões (opcional)
 *  - feedback: { ok, message, id } ou null
 *  - onConfirm / onRelease / onCloseFeedback: ações
 */
import Alert from '../../ui/Alert.jsx';
import Button from '../../ui/Button.jsx';
import Card from '../../ui/Card.jsx';
import SeatLegend from './SeatLegend.jsx';
import './Seats.css';

export default function SeatPanel({
  currentSeat, pendingSeat, available, canConfirm, canRelease, hint, feedback,
  onConfirm, onRelease, onCloseFeedback,
}) {
  return (
    <Card title="Seu assento" className="seat-panel">
      <SeatLegend />

      <dl className="seat-panel__stats">
        <div>
          <dt>Seu assento</dt>
          <dd className="text-mono">{currentSeat ?? '—'}</dd>
        </div>
        <div>
          <dt>Selecionado</dt>
          <dd className="text-mono">{pendingSeat ?? '—'}</dd>
        </div>
        <div>
          <dt>Livres</dt>
          <dd className="text-mono">{available}</dd>
        </div>
      </dl>

      {feedback && (
        <Alert key={feedback.id} variant={feedback.ok ? 'success' : 'error'} onClose={onCloseFeedback}>
          {feedback.message}
        </Alert>
      )}

      <div className="seat-panel__actions">
        <Button fullWidth disabled={!canConfirm} onClick={onConfirm}>
          Confirmar
        </Button>
        <Button variant="secondary" fullWidth disabled={!canRelease} onClick={onRelease}>
          Liberar assento
        </Button>
        {hint && <p id="seat-hint" className="seat-panel__hint text-caption">{hint}</p>}
      </div>
    </Card>
  );
}
