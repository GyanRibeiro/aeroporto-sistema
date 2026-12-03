/*
 * UtilityBar — barra utilitária decorativa acima do cabeçalho (DESIGN.md 4).
 * Os itens parecem reais, mas não executam lógica: ao clicar, avisam "Em breve".
 * Props:
 *  - onComingSoon: () => void, chamado ao clicar em qualquer item
 */
import { ChevronDown, Contrast } from 'lucide-react';
import './UtilityBar.css';

export default function UtilityBar({ onComingSoon }) {
  return (
    <div className="utility-bar">
      <ul className="utility-bar__list container" aria-label="Preferências do site">
        <li>
          <button type="button" className="utility-bar__item" onClick={onComingSoon}>
            Acessibilidade
          </button>
        </li>
        <li>
          <button type="button" className="utility-bar__item" onClick={onComingSoon}>
            Contraste
            <Contrast className="utility-bar__icon" aria-hidden="true" />
          </button>
        </li>
        <li>
          <button type="button" className="utility-bar__item" onClick={onComingSoon}>
            <span aria-hidden="true">PT-BR</span>
            <span className="visually-hidden">Idioma: português do Brasil</span>
            <ChevronDown className="utility-bar__icon" aria-hidden="true" />
          </button>
        </li>
        <li>
          <button type="button" className="utility-bar__item" onClick={onComingSoon}>
            <span aria-hidden="true">R$</span>
            <span className="visually-hidden">Moeda: real</span>
          </button>
        </li>
      </ul>
    </div>
  );
}
