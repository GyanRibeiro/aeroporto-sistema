/*
 * Input — campo de texto com rótulo, ícone opcional e ajuda/erro (DESIGN.md 3.2).
 * Props:
 *  - id: id único do campo (obrigatório para acessibilidade)
 *  - label: rótulo exibido em Overline acima do campo
 *  - icon: ícone do lucide-react à esquerda (opcional)
 *  - helpText / error: mensagem abaixo do campo (error tem prioridade)
 *  - className: classe extra para o contêiner
 *  - demais props vão para o <input> (value, onChange, type, placeholder, required...)
 */
import Field from './Field.jsx';

export default function Input({ id, label, icon: Icon, helpText, error, className, ...rest }) {
  return (
    <Field id={id} label={label} helpText={helpText} error={error} className={className}>
      {(describedBy) => (
        <div className={`field__wrapper${Icon ? ' field__wrapper--with-icon' : ''}`}>
          {Icon && <Icon className="field__icon" aria-hidden="true" />}
          <input
            id={id}
            className="field__control"
            aria-describedby={describedBy}
            aria-invalid={error ? true : undefined}
            {...rest}
          />
        </div>
      )}
    </Field>
  );
}
