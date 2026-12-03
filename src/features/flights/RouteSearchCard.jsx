/*
 * RouteSearchCard — card "Para onde você quer ir?" sobre o hero (DESIGN.md 5.1).
 * Pílulas de tipo de viagem e links de cupom/stopover são decorativos.
 * Props:
 *  - cities: array de siglas das cidades existentes nos voos
 *  - initialOrigin / initialDestination: siglas iniciais (padrão SLZ e LIM)
 *  - onSearch: ({ origin, destination }) => void, chamado em "Buscar rotas"
 *  - onComingSoon: () => void, para os elementos decorativos
 *  - className: classe extra
 */
import { useState } from 'react';
import { Info, Search } from 'lucide-react';
import Button from '../../ui/Button.jsx';
import Card from '../../ui/Card.jsx';
import Pill from '../../ui/Pill.jsx';
import CityFields from './CityFields.jsx';
import './RouteSearch.css';

export default function RouteSearchCard({
  cities,
  initialOrigin = 'SLZ',
  initialDestination = 'LIM',
  onSearch,
  onComingSoon,
  className = '',
}) {
  const [tripType, setTripType] = useState('round');
  const [origin, setOrigin] = useState(cities.includes(initialOrigin) ? initialOrigin : cities[0]);
  const [destination, setDestination] = useState(
    cities.includes(initialDestination) ? initialDestination : cities[1],
  );
  const sameCity = origin === destination;

  // Entrada: evento do formulário. Saída: nenhuma. Pede a busca se as cidades forem diferentes.
  function handleSubmit(event) {
    event.preventDefault();
    if (!sameCity) {
      onSearch({ origin, destination });
    }
  }

  // Entrada: nenhuma. Saída: nenhuma. Troca origem e destino.
  function handleSwap() {
    setOrigin(destination);
    setDestination(origin);
  }

  return (
    <Card title="Para onde você quer ir?" elevated className={`route-search ${className}`.trim()}>
      <form className="route-search__form" onSubmit={handleSubmit}>
        <div className="route-search__pills" role="group" aria-label="Tipo de viagem">
          <Pill selected={tripType === 'round'} onClick={() => setTripType('round')}>Ida e volta</Pill>
          <Pill selected={tripType === 'one-way'} onClick={() => setTripType('one-way')}>Somente ida</Pill>
        </div>

        <CityFields
          cities={cities}
          origin={origin}
          destination={destination}
          onOriginChange={setOrigin}
          onDestinationChange={setDestination}
          onSwap={handleSwap}
        />

        {sameCity && (
          <p id="route-search-hint" className="route-search__hint text-caption">
            Escolha um destino diferente da origem.
          </p>
        )}
        <Button
          type="submit"
          icon={Search}
          fullWidth
          disabled={sameCity}
          aria-describedby={sameCity ? 'route-search-hint' : undefined}
        >
          Buscar rotas
        </Button>

        <div className="route-search__links">
          <Button variant="ghost" icon={Info} onClick={onComingSoon}>+ Adicionar cupom</Button>
          <Button variant="ghost" icon={Info} onClick={onComingSoon}>+ Adicionar Stopover</Button>
        </div>
      </form>
    </Card>
  );
}
