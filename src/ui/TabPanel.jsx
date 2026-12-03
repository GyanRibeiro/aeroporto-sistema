/*
 * TabPanel — conteúdo de uma aba, com fade de 150ms ao aparecer (DESIGN.md 2.8 e 3.8).
 * Renderize só o painel ativo; o fade roda a cada troca de aba.
 * Props:
 *  - tabId: id da aba à qual o painel pertence
 *  - idPrefix: mesmo prefixo usado no Tabs (padrão 'tabs')
 *  - className: classe extra
 *  - children: conteúdo da aba
 */
import { getPanelId, getTabId } from './tabIds.js';
import './Tabs.css';

export default function TabPanel({ tabId, idPrefix = 'tabs', className = '', children }) {
  return (
    <div
      role="tabpanel"
      id={getPanelId(idPrefix, tabId)}
      aria-labelledby={getTabId(idPrefix, tabId)}
      tabIndex={0}
      className={`tab-panel ${className}`.trim()}
    >
      {children}
    </div>
  );
}
