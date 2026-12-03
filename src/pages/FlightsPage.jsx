/*
 * FlightsPage — aba inicial "Painel de voos" (DESIGN.md 5.1).
 * Etapa 3: só a estrutura (hero com card sobreposto). Busca de rotas e lista de voos na etapa 4.
 * Props: nenhuma (lê o estado compartilhado via useAirport).
 */
import { Plane } from 'lucide-react';
import Hero from '../layout/Hero.jsx';
import Card from '../ui/Card.jsx';
import EmptyState from '../ui/EmptyState.jsx';
import { useAirport } from '../state/AirportContext.jsx';
import './Page.css';

export default function FlightsPage() {
  const { flights } = useAirport();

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
      <div className="page__content page__content--overlap container">
        <Card title="Para onde você quer ir?" elevated>
          <EmptyState
            icon={Plane}
            title="Busca de rotas em construção"
            description="Esta área recebe a busca de rotas na próxima etapa."
          />
        </Card>
        <Card title="Painel de voos">
          <p className="text-muted">{flights.length} voos cadastrados no sistema.</p>
        </Card>
      </div>
    </>
  );
}
