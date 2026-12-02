// Entrada: permissão para chamar e ação do botão. Saída: botão do portão com aviso quando bloqueado.
export default function CallNextButton({ canCall, onCallNext }) {
  return (
    <div>
      <button type="button" disabled={!canCall} onClick={onCallNext}>
        Chamar próximo
      </button>
      {!canCall && <p className="boarding-hint">A chamada fica disponível quando o voo estiver em embarque.</p>}
    </div>
  );
}
