/*
 * SeatsPage — aba "Assentos" (DESIGN.md 5.3): faixa navy, escolha de voo e passageiro,
 * mapa do avião e painel lateral (abaixo do mapa no mobile).
 * Props: nenhuma.
 */
import SeatMap from '../features/seats/SeatMap.jsx';
import SeatPanel from '../features/seats/SeatPanel.jsx';
import SeatSelectors from '../features/seats/SeatSelectors.jsx';
import useSeatSelection from '../features/seats/useSeatSelection.js';
import Hero from '../layout/Hero.jsx';
import './Page.css';
import './SeatsPage.css';

// Entrada: estado da seleção. Saída: texto que explica por que o mapa ou os botões estão bloqueados.
function getHint({ isOpen, passenger, pendingSeat }) {
  if (!isOpen) return 'Voo encerrado: não é possível escolher nem liberar assentos.';
  if (!passenger) return 'Escolha um passageiro com check-in para selecionar um assento.';
  if (!pendingSeat) return 'Escolha um assento livre no mapa e confirme.';
  return null;
}

export default function SeatsPage() {
  const seats = useSeatSelection();
  const { isOpen, passenger, pendingSeat } = seats;
  const locked = !isOpen || !passenger;
  const hint = getHint(seats);

  return (
    <>
      <Hero title="Escolha seu assento" />
      <div className="page__content container">
        <SeatSelectors
          flights={seats.flights}
          flight={seats.flight}
          passengers={seats.checkedInPassengers}
          passengerId={passenger?.id ?? ''}
          onFlightChange={seats.changeFlight}
          onPassengerChange={seats.changePassenger}
        />

        <div className="seats-page__layout">
          <SeatMap
            grid={seats.grid}
            getSeatStatus={seats.getSeatStatus}
            selectedSeat={seats.selectedSeat}
            locked={locked}
            describedBy={locked && hint ? 'seat-hint' : undefined}
            onSelect={seats.selectSeat}
          />
          <SeatPanel
            currentSeat={passenger?.seat ?? null}
            pendingSeat={pendingSeat}
            available={seats.available}
            canConfirm={!locked && Boolean(pendingSeat)}
            canRelease={!locked && Boolean(passenger.seat)}
            hint={hint}
            feedback={seats.feedback}
            onConfirm={seats.confirmSeat}
            onRelease={seats.releaseCurrentSeat}
            onCloseFeedback={seats.clearFeedback}
          />
        </div>
      </div>
    </>
  );
}
