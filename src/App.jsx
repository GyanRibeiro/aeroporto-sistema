import CheckInPage from './features/checkin/CheckInPage.jsx';

// Entrada: nenhuma. Saída: página inicial do sistema de aeroporto.
export default function App() {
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
