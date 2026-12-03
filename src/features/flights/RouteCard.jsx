/*
 * RouteCard — card horizontal de uma rota encontrada (DESIGN.md 5.1, "Resultado da busca"):
 * badge "Direto" / "N conexões" e linha do tempo dos trechos ligados por linha tracejada.
 * Props:
 *  - route: array de voos (objetos do mock) na ordem dos trechos
 */
import { Plane } from 'lucide-react';
import formatHelpers from '../../helpers/format.js';
import StatusBadge from '../../ui/StatusBadge.jsx';
import './Routes.css';

const { formatTime } = formatHelpers;

// Entrada: quantidade de trechos. Saída: texto do badge ("Direto", "1 conexão", "2 conexões").
function getConnectionsLabel(legs) {
  const connections = legs - 1;
  if (connections === 0) return 'Direto';
  return connections === 1 ? '1 conexão' : `${connections} conexões`;
}

export default function RouteCard({ route }) {
  const isDirect = route.length === 1;

  return (
    <article className="route-card">
      <StatusBadge tone={isDirect ? 'success' : 'info'} className="route-card__badge">
        {getConnectionsLabel(route.length)}
      </StatusBadge>

      <ol className="route-card__legs" aria-label="Trechos da rota">
        {route.map((flight, index) => (
          <li key={flight.code} className="route-card__leg">
            {index > 0 && (
              <span className="route-card__connector" aria-hidden="true">
                <Plane className="route-card__plane" />
              </span>
            )}
            <div className="route-card__leg-info">
              <span className="text-mono">{flight.code}</span>
              <span className="route-card__cities">
                {flight.origin}
                <span aria-hidden="true"> → </span>
                <span className="visually-hidden"> para </span>
                {flight.destination}
              </span>
              <span className="text-caption text-muted">Partida {formatTime(flight.departureTime)}</span>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}
