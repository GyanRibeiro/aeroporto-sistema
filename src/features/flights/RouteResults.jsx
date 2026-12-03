/*
 * RouteResults — resultado da busca de rotas (DESIGN.md 5.1): título com a contagem
 * e um RouteCard por rota, ou EmptyState quando não há rota.
 * Props:
 *  - origin / destination: siglas buscadas
 *  - routes: array de rotas (cada rota é um array de voos), já ordenado
 */
import { useId } from 'react';
import { Route } from 'lucide-react';
import EmptyState from '../../ui/EmptyState.jsx';
import RouteCard from './RouteCard.jsx';
import './Routes.css';

export default function RouteResults({ origin, destination, routes }) {
  const titleId = useId();
  const count = routes.length;
  const noun = count === 1 ? 'rota encontrada' : 'rotas encontradas';

  return (
    <section className="route-results" aria-labelledby={titleId}>
      <div aria-live="polite">
        <h3 id={titleId} className="route-results__title">
          {count} {noun} de {origin} para {destination}
        </h3>
      </div>

      {count === 0 ? (
        <div className="route-results__empty">
          <EmptyState
            icon={Route}
            title="Nenhuma rota disponível para este trecho"
            description="Voos cancelados ou que já partiram não entram na busca."
            headingLevel={4}
          />
        </div>
      ) : (
        <ul className="route-results__list">
          {routes.map((route) => (
            <li key={route.map((flight) => flight.code).join('-')}>
              <RouteCard route={route} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
