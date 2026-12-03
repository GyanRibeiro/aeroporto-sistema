/*
 * CallNextButton — botão "Chamar próximo" do portão (DESIGN.md 5.2). Fica desabilitado
 * quando o voo não está embarcando ou a fila está vazia, com texto explicando o motivo.
 * Props:
 *  - canCall: true quando o voo está com status boarding
 *  - isQueueEmpty: true quando não há ninguém na fila
 *  - onCallNext: () => void
 */
import Button from '../../ui/Button.jsx';
import './CheckIn.css';

// Entrada: permissão para chamar, fila vazia e ação do botão. Saída: botão com aviso quando bloqueado.
export default function CallNextButton({ canCall, isQueueEmpty = false, onCallNext }) {
  const hint = !canCall
    ? 'A chamada fica disponível quando o voo estiver embarcando.'
    : isQueueEmpty && 'Não há passageiros na fila deste voo.';

  return (
    <div className="call-next">
      <Button
        fullWidth
        disabled={Boolean(hint)}
        aria-describedby={hint ? 'call-next-hint' : undefined}
        onClick={onCallNext}
      >
        Chamar próximo
      </Button>
      {hint && (
        <p id="call-next-hint" className="call-next__hint text-caption">
          {hint}
        </p>
      )}
    </div>
  );
}
