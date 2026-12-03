/*
 * SeatsPage — aba "Assentos" (DESIGN.md 5.3).
 * Etapa 3: só a faixa navy e um estado vazio. Mapa de assentos na etapa 6.
 * Props: nenhuma.
 */
import { Armchair } from 'lucide-react';
import Hero from '../layout/Hero.jsx';
import Card from '../ui/Card.jsx';
import EmptyState from '../ui/EmptyState.jsx';
import './Page.css';

export default function SeatsPage() {
  return (
    <>
      <Hero title="Escolha seu assento" />
      <div className="page__content container">
        <Card>
          <EmptyState
            icon={Armchair}
            title="Mapa de assentos em construção"
            description="Esta área recebe o mapa do avião em uma próxima etapa."
          />
        </Card>
      </div>
    </>
  );
}
