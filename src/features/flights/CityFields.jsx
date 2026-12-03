/*
 * CityFields — bloco Origem/Destino do card de busca (DESIGN.md 5.1, item 3), com o
 * botão circular que inverte origem e destino sobre o divisor.
 * Props:
 *  - cities: array de siglas de cidade (ex.: ['BSB', 'SLZ'])
 *  - origin / destination: siglas selecionadas
 *  - onOriginChange / onDestinationChange: (sigla) => void
 *  - onSwap: () => void, inverte origem e destino
 */
import { ArrowUpDown, ChevronDown, PlaneLanding, PlaneTakeoff } from 'lucide-react';
import { formatCity } from '../../constants/cities.js';
import './RouteSearch.css';

// Linha de uma cidade: ícone, rótulo e select sem borda.
function CityRow({ id, label, icon: Icon, value, cities, onChange }) {
  return (
    <div className="city-fields__row">
      <Icon className="city-fields__icon" aria-hidden="true" />
      <div className="city-fields__control">
        <label className="city-fields__label text-overline" htmlFor={id}>{label}</label>
        <select
          id={id}
          className="city-fields__select"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        >
          {cities.map((city) => (
            <option key={city} value={city}>{formatCity(city)}</option>
          ))}
        </select>
        <ChevronDown className="city-fields__chevron" aria-hidden="true" />
      </div>
    </div>
  );
}

export default function CityFields({ cities, origin, destination, onOriginChange, onDestinationChange, onSwap }) {
  return (
    <div className="city-fields">
      <CityRow
        id="route-origin"
        label="Origem"
        icon={PlaneTakeoff}
        value={origin}
        cities={cities}
        onChange={onOriginChange}
      />
      <div className="city-fields__divider" />
      <CityRow
        id="route-destination"
        label="Destino"
        icon={PlaneLanding}
        value={destination}
        cities={cities}
        onChange={onDestinationChange}
      />
      <button type="button" className="city-fields__swap" aria-label="Inverter origem e destino" onClick={onSwap}>
        <ArrowUpDown aria-hidden="true" />
      </button>
    </div>
  );
}
