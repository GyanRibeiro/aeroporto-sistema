/*
 * CheckInPage (página) — aba "Check-in" (DESIGN.md 5.2).
 * Reaproveita os componentes de src/features/checkin/, estilizados com src/ui/ e os tokens.
 * Props: nenhuma.
 */
import CheckInFeature from '../features/checkin/CheckInPage.jsx';
import Hero from '../layout/Hero.jsx';
import './Page.css';

export default function CheckInPage() {
  return (
    <>
      <Hero
        title="Check-in e embarque"
        subtitle="Faça o check-in e acompanhe a fila de embarque."
        layout="split"
        image="/images/checkin.jpg"
        imagePosition="60% 10%"
        imageAlt="Casal com malas de mão conversando no corredor envidraçado de um aeroporto"
      />
      <div className="page__content container">
        <CheckInFeature />
      </div>
    </>
  );
}
