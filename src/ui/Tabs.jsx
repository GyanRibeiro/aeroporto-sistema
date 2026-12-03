/*
 * Tabs — barra de abas navy (DESIGN.md 3.8), com navegação por setas, Home e End.
 * Usar junto com TabPanel, passando o mesmo idPrefix. Só o painel ativo existe no DOM,
 * então só a aba ativa aponta para ele em aria-controls.
 * Props:
 *  - tabs: array de { id, label, icon } (icon é um componente do lucide-react)
 *  - activeId: id da aba ativa
 *  - onChange: (id) => void, chamado ao clicar ou ao navegar pelo teclado
 *  - label: nome acessível da lista de abas (ex.: "Seções do aeroporto")
 *  - idPrefix: prefixo dos ids de aba e painel (padrão 'tabs')
 */
import { useRef } from 'react';
import { getPanelId, getTabId } from './tabIds.js';
import './Tabs.css';

export default function Tabs({ tabs, activeId, onChange, label, idPrefix = 'tabs' }) {
  const tabRefs = useRef({});

  // Entrada: índice desejado. Saída: nenhuma. Ativa e foca a aba (com volta circular).
  function focusTab(index) {
    const tab = tabs[(index + tabs.length) % tabs.length];
    onChange(tab.id);
    tabRefs.current[tab.id]?.focus();
  }

  // Entrada: evento de teclado. Saída: nenhuma. Setas, Home e End trocam de aba.
  function handleKeyDown(event) {
    const current = tabs.findIndex((tab) => tab.id === activeId);
    const keyActions = {
      ArrowRight: () => focusTab(current + 1),
      ArrowLeft: () => focusTab(current - 1),
      Home: () => focusTab(0),
      End: () => focusTab(tabs.length - 1),
    };

    if (keyActions[event.key]) {
      event.preventDefault();
      keyActions[event.key]();
    }
  }

  return (
    <nav className="tabs" aria-label={label}>
      <div className="tabs__list container" role="tablist" aria-label={label} onKeyDown={handleKeyDown}>
        {tabs.map(({ id, label: tabLabel, icon: Icon }) => {
          const selected = id === activeId;
          return (
            <button
              key={id}
              ref={(element) => { tabRefs.current[id] = element; }}
              type="button"
              role="tab"
              id={getTabId(idPrefix, id)}
              aria-selected={selected}
              aria-controls={selected ? getPanelId(idPrefix, id) : undefined}
              tabIndex={selected ? 0 : -1}
              className={`tabs__tab${selected ? ' tabs__tab--active' : ''}`}
              onClick={() => onChange(id)}
            >
              {Icon && <Icon className="tabs__icon" aria-hidden="true" />}
              {tabLabel}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
