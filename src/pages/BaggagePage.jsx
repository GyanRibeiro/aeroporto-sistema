/*
 * BaggagePage — aba "Bagagens" (DESIGN.md 5.4).
 * Etapa 3: só a faixa navy e um estado vazio. Despacho e porão na etapa 7.
 * Props: nenhuma.
 */
import { Luggage } from 'lucide-react';
import Hero from '../layout/Hero.jsx';
import Card from '../ui/Card.jsx';
import EmptyState from '../ui/EmptyState.jsx';
import './Page.css';

export default function BaggagePage() {
  return (
    <>
      <Hero title="Bagagens" />
      <div className="page__content container">
        <Card>
          <EmptyState
            icon={Luggage}
            title="Bagagens em construção"
            description="Esta área recebe o despacho e o porão do voo em uma próxima etapa."
          />
        </Card>
      </div>
    </>
  );
}
