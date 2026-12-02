import { useState } from 'react';
import checkin from './index.js';
import PassengerCard from './PassengerCard.jsx';

const { searchPassengers } = checkin;

// Entrada: ações de busca e check-in. Saída: formulário com os passageiros encontrados.
export default function CheckInForm({ onCheckIn, onSearch }) {
  const [query, setQuery] = useState('');
  const [matches, setMatches] = useState(null);

  // Entrada: evento do formulário. Saída: nenhuma. Atualiza os resultados da busca.
  function handleSearch(event) {
    event.preventDefault();
    setMatches(searchPassengers(query));
    onSearch();
  }

  return (
    <>
      <form onSubmit={handleSearch}>
        <label htmlFor="passenger-search">Nome ou documento</label>
        <div className="search-row">
          <input
            id="passenger-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            required
          />
          <button type="submit">Buscar</button>
        </div>
      </form>
      {matches?.length === 0 && <p role="status">Passageiro não encontrado.</p>}
      {matches?.length > 0 && (
        <ul className="search-results">
          {matches.map((passenger) => (
            <li key={passenger.id}>
              <PassengerCard passenger={passenger} showDocument>
                {passenger.checkedIn && <span className="badge">Check-in feito</span>}
                <button type="button" onClick={() => onCheckIn(passenger)}>
                  Fazer check-in
                </button>
              </PassengerCard>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
