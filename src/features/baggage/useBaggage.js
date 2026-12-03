/*
 * useBaggage — estado e ações da aba Bagagens (DESIGN.md 5.4).
 * Chama a lógica de src/features/baggage/index.js e, depois de cada mudança, refresh()
 * do estado compartilhado. Mensagens da lógica são exibidas como vieram; descarregar
 * não devolve mensagem, então o texto é montado aqui.
 * Entrada: nenhuma. Saída: dados para a tela e as ações (ver o objeto retornado).
 */
import { useState } from 'react';
import flightHelpers from '../../helpers/flights.js';
import { useAirport } from '../../state/AirportContext.jsx';
import baggageFeature from './index.js';

const { checkBaggage, unloadNextBaggage, undoLastAction, canUndo, getHold, getHoldTotals } = baggageFeature;
const { isFlightOpen } = flightHelpers;

// Entrada: passageiros e código do voo. Saída: passageiros do voo, com check-in primeiro.
function getFlightPassengers(passengers, flightCode) {
  return passengers
    .filter((passenger) => passenger.flightCode === flightCode)
    .sort((a, b) => Number(b.checkedIn) - Number(a.checkedIn));
}

// Entrada: voos e passageiros. Saída: primeiro voo aberto com check-in feito (ou o primeiro aberto).
function pickInitialFlight(flights, passengers) {
  const open = flights.filter(isFlightOpen);
  const withCheckIn = open.find((flight) => getFlightPassengers(passengers, flight.code)[0]?.checkedIn);
  return (withCheckIn ?? open[0] ?? flights[0]).code;
}

export default function useBaggage() {
  const { flights, passengers, baggage, refresh } = useAirport();
  const [flightCode, setFlightCode] = useState(() => pickInitialFlight(flights, passengers));
  const [passengerId, setPassengerId] = useState(() => getFlightPassengers(passengers, flightCode)[0]?.id ?? '');
  const [formFeedback, setFormFeedback] = useState(null);
  const [holdFeedback, setHoldFeedback] = useState(null);

  const flight = flights.find((item) => item.code === flightCode);
  const flightPassengers = getFlightPassengers(passengers, flightCode);
  const passenger = flightPassengers.find((item) => item.id === passengerId) ?? null;

  // Entrada: código do voo. Saída: nenhuma.
  function changeFlight(code) {
    setFlightCode(code);
    setPassengerId(getFlightPassengers(passengers, code)[0]?.id ?? '');
    setFormFeedback(null);
    setHoldFeedback(null);
  }

  // Entrada: peso em kg (número, ou NaN se vazio). Saída: true se a mala foi despachada.
  function dispatchBag(weightKg) {
    const result = checkBaggage(passenger, weightKg);
    refresh();
    setFormFeedback({ ok: result.ok, message: result.message, id: Date.now() });
    return result.ok;
  }

  // Entrada: nenhuma. Saída: nenhuma. Tira a mala do topo do porão (só depois que o voo partiu).
  function unloadBag() {
    const bag = unloadNextBaggage(flightCode);
    refresh();
    setHoldFeedback(
      bag
        ? { ok: true, message: `Mala ${bag.tag} descarregada do porão.`, id: Date.now() }
        : { ok: false, message: 'Não há mala para descarregar neste voo.', id: Date.now() },
    );
  }

  // Entrada: nenhuma. Saída: nenhuma. Desfaz o último despacho (pode ser de outro voo).
  function undoLast() {
    const result = undoLastAction();
    refresh();
    const otherFlight = result.baggage && result.baggage.flightCode !== flightCode ? result.baggage.flightCode : null;
    setHoldFeedback({ ok: result.ok, message: result.message, otherFlight, id: Date.now() });
  }

  return {
    flights, flight, flightPassengers, passenger,
    hold: getHold(flightCode),
    totals: getHoldTotals(flightCode),
    canUndo: canUndo(),
    countBags: (id) => baggage.filter((bag) => bag.passengerId === id).length,
    formFeedback, holdFeedback,
    changeFlight, changePassenger: setPassengerId, dispatchBag, unloadBag, undoLast,
    clearFormFeedback: () => setFormFeedback(null),
    clearHoldFeedback: () => setHoldFeedback(null),
  };
}
