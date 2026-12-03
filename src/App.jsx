import CheckInPage from './features/checkin/CheckInPage.jsx';
import UiShowcase from './dev/UiShowcase.jsx';

// Vitrine temporária dos componentes (etapa 2): abre com /?ui. Sai na etapa 3.
const showUiShowcase = new URLSearchParams(window.location.search).has('ui');

// Entrada: nenhuma. Saída: página inicial do sistema de aeroporto.
export default function App() {
  if (showUiShowcase) {
    return <UiShowcase />;
  }

  return (
    <main className="airport-app">
      <header className="airport-header">
        <p>Sistema de Aeroporto</p>
        <h1>Check-in e embarque</h1>
      </header>
      <CheckInPage />
    </main>
  );
}
