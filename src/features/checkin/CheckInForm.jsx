/*
 * CheckInForm — busca de passageiro por nome ou documento e botão de check-in (DESIGN.md 5.2).
 * "Fazer check-in" fica desabilitado quando o passageiro já fez check-in.
 * Props:
 *  - onCheckIn: (passageiro) => void, chamado em "Fazer check-in"
 *  - onSearch: () => void, chamado a cada nova busca (limpa o aviso anterior)
 */
import { useState } from 'react';
import { Search, UserX } from 'lucide-react';
import Button from '../../ui/Button.jsx';
import EmptyState from '../../ui/EmptyState.jsx';
import Input from '../../ui/Input.jsx';
import StatusBadge from '../../ui/StatusBadge.jsx';
import checkin from './index.js';
import PassengerCard from './PassengerCard.jsx';
import './CheckIn.css';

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
      <form className="checkin-form" onSubmit={handleSearch}>
        <Input
          id="passenger-search"
          label="Nome ou documento"
          icon={Search}
          placeholder="Ex.: Ana Souza ou 111.222.333-01"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          required
        />
        <Button type="submit" variant="secondary" icon={Search} fullWidth>
          Buscar passageiro
        </Button>
      </form>

      <div role="status">
        {matches?.length === 0 && (
          <EmptyState
            icon={UserX}
            title="Passageiro não encontrado."
            description="Confira o nome ou o documento digitado."
          />
        )}
      </div>

      {matches?.length > 0 && (
        <ul className="checkin-results" aria-label="Passageiros encontrados">
          {matches.map((passenger) => (
            <li key={passenger.id}>
              <PassengerCard passenger={passenger} showDocument>
                {passenger.checkedIn && <StatusBadge tone="success">Check-in feito</StatusBadge>}
                <Button disabled={passenger.checkedIn} onClick={() => onCheckIn(passenger)}>
                  Fazer check-in
                </Button>
              </PassengerCard>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
