/*
 * App — estrutura global do ADA Airport (DESIGN.md 4 e 6): barra utilitária, cabeçalho,
 * abas, conteúdo da aba ativa e rodapé, dentro do estado compartilhado (AirportProvider).
 * Também mostra o aviso "Em breve" dos elementos decorativos.
 * Props: nenhuma.
 */
import { useCallback, useState } from 'react';
import { Armchair, Luggage, Plane, Ticket } from 'lucide-react';
import Footer from './layout/Footer.jsx';
import Header from './layout/Header.jsx';
import UtilityBar from './layout/UtilityBar.jsx';
import BaggagePage from './pages/BaggagePage.jsx';
import CheckInPage from './pages/CheckInPage.jsx';
import FlightsPage from './pages/FlightsPage.jsx';
import SeatsPage from './pages/SeatsPage.jsx';
import { AirportProvider } from './state/AirportContext.jsx';
import Alert from './ui/Alert.jsx';
import TabPanel from './ui/TabPanel.jsx';
import Tabs from './ui/Tabs.jsx';
import './App.css';

const TABS = [
  { id: 'flights', label: 'Painel de voos', icon: Plane, Page: FlightsPage },
  { id: 'checkin', label: 'Check-in', icon: Ticket, Page: CheckInPage },
  { id: 'seats', label: 'Assentos', icon: Armchair, Page: SeatsPage },
  { id: 'baggage', label: 'Bagagens', icon: Luggage, Page: BaggagePage },
];

export default function App() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  // Contador do aviso "Em breve": 0 = escondido; cada clique gera um novo aviso (reinicia os 5s).
  const [comingSoonCount, setComingSoonCount] = useState(0);
  const showComingSoon = useCallback(() => setComingSoonCount((count) => count + 1), []);
  const { Page } = TABS.find((tab) => tab.id === activeTab);

  return (
    <AirportProvider>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <UtilityBar onComingSoon={showComingSoon} />
      <Header onComingSoon={showComingSoon} />
      <Tabs
        tabs={TABS}
        activeId={activeTab}
        onChange={setActiveTab}
        label="Seções do aeroporto"
        idPrefix="app"
      />

      <main id="conteudo" tabIndex={-1} className="app-main">
        <TabPanel key={activeTab} tabId={activeTab} idPrefix="app">
          <Page onComingSoon={showComingSoon} />
        </TabPanel>
      </main>

      <Footer />

      {comingSoonCount > 0 && (
        <div className="app-toast">
          <Alert key={comingSoonCount} variant="info" onClose={() => setComingSoonCount(0)}>
            Em breve.
          </Alert>
        </div>
      )}
    </AirportProvider>
  );
}
