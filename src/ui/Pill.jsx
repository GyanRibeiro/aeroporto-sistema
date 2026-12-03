/*
 * Pill — chip de seleção (DESIGN.md 3.4). Quando selecionada, mostra o ícone Check à esquerda.
 * Props:
 *  - selected: indica se está selecionada (vira aria-pressed)
 *  - onClick: ação ao clicar (opcional; em pílulas decorativas pode não fazer nada)
 *  - children: texto da pílula
 *  - demais props vão para o <button>
 */
import { Check } from 'lucide-react';
import './Pill.css';

export default function Pill({ selected = false, className = '', children, ...rest }) {
  return (
    <button
      type="button"
      className={`pill${selected ? ' pill--selected' : ''} ${className}`.trim()}
      aria-pressed={selected}
      {...rest}
    >
      {selected && <Check className="pill__icon" aria-hidden="true" />}
      {children}
    </button>
  );
}
