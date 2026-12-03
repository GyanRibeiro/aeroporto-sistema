/*
 * Field — moldura de campo de formulário (DESIGN.md 3.2): rótulo Overline acima,
 * controle no meio e texto de ajuda ou erro abaixo (Caption). Usado por Input e Select.
 * Props:
 *  - id: id do controle (liga o <label> e o aria-describedby)
 *  - label: texto do rótulo
 *  - helpText: texto de ajuda opcional
 *  - error: mensagem de erro opcional (substitui a ajuda e pinta o campo de vermelho)
 *  - hideLabel: esconde o rótulo visualmente (continua disponível para leitores de tela)
 *  - className: classe extra para o contêiner
 *  - children: função (describedBy) => controle
 */
import './Field.css';

export default function Field({ id, label, helpText, error, hideLabel = false, className = '', children }) {
  const messageId = error || helpText ? `${id}-message` : undefined;
  const labelClass = hideLabel ? 'visually-hidden' : 'field__label text-overline';

  return (
    <div className={`field${error ? ' field--error' : ''} ${className}`.trim()}>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      {children(messageId)}
      {messageId && (
        <p id={messageId} className="field__message text-caption">
          {error || helpText}
        </p>
      )}
    </div>
  );
}
