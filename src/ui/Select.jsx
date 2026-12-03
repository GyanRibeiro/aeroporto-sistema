/*
 * Select — lista de opções com o mesmo visual do Input e seta ChevronDown (DESIGN.md 3.2).
 * Props:
 *  - id: id único do campo (obrigatório para acessibilidade)
 *  - label: rótulo exibido em Overline acima do campo
 *  - hideLabel: esconde o rótulo visualmente (fica só para leitores de tela)
 *  - options: array de { value, label, disabled? }
 *  - placeholder: texto de uma primeira opção vazia e desabilitada (opcional)
 *  - icon: ícone do lucide-react à esquerda (opcional)
 *  - helpText / error: mensagem abaixo do campo (error tem prioridade)
 *  - className: classe extra para o contêiner
 *  - demais props vão para o <select> (value, onChange, disabled...)
 */
import { ChevronDown } from 'lucide-react';
import Field from './Field.jsx';

export default function Select({
  id,
  label,
  hideLabel,
  options,
  placeholder,
  icon: Icon,
  helpText,
  error,
  className,
  ...rest
}) {
  return (
    <Field id={id} label={label} hideLabel={hideLabel} helpText={helpText} error={error} className={className}>
      {(describedBy) => (
        <div className={`field__wrapper${Icon ? ' field__wrapper--with-icon' : ''}`}>
          {Icon && <Icon className="field__icon" aria-hidden="true" />}
          <select
            id={id}
            className="field__control field__control--select"
            aria-describedby={describedBy}
            aria-invalid={error ? true : undefined}
            {...rest}
          >
            {placeholder && <option value="" disabled>{placeholder}</option>}
            {options.map((option) => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown className="field__chevron" aria-hidden="true" />
        </div>
      )}
    </Field>
  );
}
