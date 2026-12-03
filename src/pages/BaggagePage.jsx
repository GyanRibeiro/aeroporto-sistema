/*
 * BaggagePage — aba "Bagagens" (DESIGN.md 5.4): faixa navy, despacho de bagagem,
 * porão do voo em pilha e card promocional decorativo.
 * Props:
 *  - onComingSoon: () => void, para o botão do card promocional
 */
import BaggageHold from '../features/baggage/BaggageHold.jsx';
import CheckBaggageForm from '../features/baggage/CheckBaggageForm.jsx';
import useBaggage from '../features/baggage/useBaggage.js';
import Hero from '../layout/Hero.jsx';
import PromoCard from '../ui/PromoCard.jsx';
import './BaggagePage.css';
import './Page.css';

export default function BaggagePage({ onComingSoon }) {
  const bags = useBaggage();

  return (
    <>
      <Hero title="Bagagens" />
      <div className="page__content container">
        <div className="baggage-page__layout">
          <CheckBaggageForm
            flights={bags.flights}
            flight={bags.flight}
            passengers={bags.flightPassengers}
            passengerId={bags.passenger?.id ?? ''}
            countBags={bags.countBags}
            feedback={bags.formFeedback}
            onFlightChange={bags.changeFlight}
            onPassengerChange={bags.changePassenger}
            onDispatch={bags.dispatchBag}
            onCloseFeedback={bags.clearFormFeedback}
          />
          <BaggageHold
            flight={bags.flight}
            hold={bags.hold}
            totals={bags.totals}
            passengers={bags.flightPassengers}
            canUndo={bags.canUndo}
            feedback={bags.holdFeedback}
            onUnload={bags.unloadBag}
            onUndo={bags.undoLast}
            onCloseFeedback={bags.clearHoldFeedback}
          />
          <PromoCard
            className="baggage-page__promo"
            layout="banner"
            image="/images/viagem-grupo.jpg"
            imagePosition="center 70%"
            imageAlt="Grupo de amigos admirando montanhas durante uma viagem"
            overline="Para a turma toda"
            title="Viaje em grupo com a ADA Airport"
            actionLabel="Saiba mais"
            onAction={onComingSoon}
          />
        </div>
      </div>
    </>
  );
}
