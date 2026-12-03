/*
 * UiShowcaseFeedback — parte TEMPORÁRIA da vitrine: Alert, EmptyState e Tabs (etapa 2).
 * Será removida na etapa 3. Props: nenhuma.
 */
import { useState } from 'react';
import { Armchair, Inbox, Luggage, Plane, Ticket } from 'lucide-react';
import Alert from '../ui/Alert.jsx';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';
import EmptyState from '../ui/EmptyState.jsx';
import TabPanel from '../ui/TabPanel.jsx';
import Tabs from '../ui/Tabs.jsx';

const DEMO_TABS = [
  { id: 'flights', label: 'Painel de voos', icon: Plane },
  { id: 'checkin', label: 'Check-in', icon: Ticket },
  { id: 'seats', label: 'Assentos', icon: Armchair },
  { id: 'baggage', label: 'Bagagens', icon: Luggage },
];

const DEMO_ALERTS = [
  { variant: 'success', message: 'Check-in realizado. Passageiro na fila de embarque.' },
  { variant: 'error', message: 'Fileiras 1 a 3 são exclusivas para passageiros prioritários.' },
  { variant: 'info', message: 'Em breve.' },
];

export default function UiShowcaseFeedback() {
  const [alerts, setAlerts] = useState(DEMO_ALERTS);
  const [round, setRound] = useState(0);
  const [activeTab, setActiveTab] = useState('flights');
  const activeLabel = DEMO_TABS.find((tab) => tab.id === activeTab).label;

  // Entrada: nenhuma. Saída: nenhuma. Mostra os três alertas de novo (reinicia os 5s).
  function resetAlerts() {
    setAlerts(DEMO_ALERTS);
    setRound((value) => value + 1);
  }

  return (
    <>
      <Card title="Alertas" action={<Button variant="secondary" onClick={resetAlerts}>Mostrar de novo</Button>}>
        <div className="showcase__stack">
          {alerts.map((alert) => (
            <Alert
              key={`${alert.variant}-${round}`}
              variant={alert.variant}
              onClose={() => setAlerts((list) => list.filter((item) => item !== alert))}
            >
              {alert.message}
            </Alert>
          ))}
          <Alert variant="info" autoDismissMs={null}>Alerta fixo, sem botão de fechar.</Alert>
        </div>
      </Card>

      <Card title="Estado vazio">
        <EmptyState icon={Inbox} title="Fila vazia" description="Nenhum passageiro aguardando embarque." />
      </Card>

      <section className="showcase__tabs" aria-label="Exemplo de abas">
        <Tabs
          tabs={DEMO_TABS}
          activeId={activeTab}
          onChange={setActiveTab}
          label="Exemplo de abas"
          idPrefix="demo"
        />
        <TabPanel key={activeTab} tabId={activeTab} idPrefix="demo" className="showcase__panel container">
          <p>Conteúdo da aba <strong>{activeLabel}</strong>. Use as setas, Home e End.</p>
        </TabPanel>
      </section>
    </>
  );
}
