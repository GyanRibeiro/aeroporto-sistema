/*
 * CheckInPage (página) — aba "Check-in" (DESIGN.md 5.2).
 * Reaproveita os componentes de src/features/checkin/. Até a etapa 5 eles mantêm
 * os estilos atuais (styles.css); na etapa 5 passam a usar src/ui/ e os tokens.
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
        image="/images/checkin.jpg"
        imageAlt="Casal com malas de mão conversando no corredor envidraçado de um aeroporto"
      />
      <div className="page__content container">
        <CheckInFeature />
      </div>
    </>
  );
}
