/*
 * FlightsPage — aba inicial "Painel de voos" (DESIGN.md 5.1): hero, card de busca de rotas
 * sobre o hero, resultado da busca, painel de voos e card promocional.
 * As rotas são recalculadas a partir do estado compartilhado: se um voo mudar de status,
 * o resultado já exibido se atualiza.
 * Props:
 *  - onComingSoon: () => void, para os elementos decorativos
 */
import { useMemo, useState } from 'react';
import FlightBoard from '../features/flights/FlightBoard.jsx';
import RouteResults from '../features/flights/RouteResults.jsx';
import RouteSearchCard from '../features/flights/RouteSearchCard.jsx';
import flightsFeature from '../features/flights/index.js';
import Hero from '../layout/Hero.jsx';
import { useAirport } from '../state/AirportContext.jsx';
import PromoCard from '../ui/PromoCard.jsx';
import './FlightsPage.css';
import './Page.css';

const { findRoutes } = flightsFeature;

export default function FlightsPage({ onComingSoon }) {
  const { flights } = useAirport();
  const [search, setSearch] = useState(null);

  const cities = useMemo(() => {
    const codes = new Set(flights.flatMap((flight) => [flight.origin, flight.destination]));
    return [...codes].sort();
  }, [flights]);

  // Rotas diretas primeiro; a lógica só é chamada quando há uma busca feita.
  const routes = useMemo(() => {
    if (!search) return null;
    const found = findRoutes(search.origin, search.destination, flights);
    return [...found].sort((a, b) => a.length - b.length);
  }, [search, flights]);

  return (
    <>
      <Hero
        title="Bem-vindo ao ADA Airport"
        subtitle="Acompanhe voos, rotas e embarques em tempo real."
        image="/images/hero-wing.jpg"
        imageAlt="Asa de avião sobre um mar de nuvens, com céu azul ao fundo"
        imagePosition="center 45%"
        overlap
      />
      <div className="page__content page__content--overlap container flights-page">
        <div className="flights-page__top">
          <RouteSearchCard
            cities={cities}
            onSearch={setSearch}
            onComingSoon={onComingSoon}
            className="flights-page__search"
          />
          <PromoCard
            className="flights-page__promo"
            image="/images/destino-rio.jpg"
            imageAlt="Vista do Pão de Açúcar e da Baía de Botafogo, no Rio de Janeiro"
            overline="Destinos em destaque"
            title="Rio de Janeiro"
            actionLabel="Ver voos"
            onAction={onComingSoon}
          />
        </div>

        {routes && <RouteResults origin={search.origin} destination={search.destination} routes={routes} />}

        <FlightBoard />
      </div>
    </>
  );
}
