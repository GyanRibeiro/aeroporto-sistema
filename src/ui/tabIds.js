// Ids compartilhados entre Tabs e TabPanel, para ligar aria-controls e aria-labelledby.

// Entrada: prefixo e id da aba. Saída: id do botão da aba.
export function getTabId(prefix, id) {
  return `${prefix}-tab-${id}`;
}

// Entrada: prefixo e id da aba. Saída: id do painel controlado pela aba.
export function getPanelId(prefix, id) {
  return `${prefix}-panel-${id}`;
}
