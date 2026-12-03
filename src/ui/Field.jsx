/*
 * Field — moldura de campo de formulário (DESIGN.md 3.2): rótulo Overline acima,
 * controle no meio e texto de ajuda ou erro abaixo (Caption). Usado por Input e Select.
 * Props:
 *  - id: id do controle (liga o <label> e o aria-describedby)
 *  - label: texto do rótulo
 *  - helpText: texto de ajuda opcional
 *  - error: mensagem de erro opcional (substitui a ajuda e pinta o campo de vermelho)
 *  - className: classe extra para o contêiner
 *  - children: função (describedBy) => controle
 */
import './Field.css';

export default function Field({ id, label, helpText, error, className = '', children }) {
  const messageId = error || helpText ? `${id}-message` : undefined;

  return (
    <div className={`field${error ? ' field--error' : ''} ${className}`.trim()}>
      <label className="field__label text-overline" htmlFor={id}>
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
