/*
 * useSeatSelection — estado e ações da aba Assentos (DESIGN.md 5.3).
 * Chama a lógica de src/features/seats/index.js e, depois de cada mudança, refresh()
 * do estado compartilhado. O assento clicado fica "pendente" até o usuário confirmar.
 * Entrada: nenhuma. Saída: dados para a tela e as ações (ver o objeto retornado).
 */
import { useMemo, useState } from 'react';
import flightHelpers from '../../helpers/flights.js';
import { useAirport } from '../../state/AirportContext.jsx';
import seatsFeature from './index.js';

const { buildSeatGrid, createOccupiedSet, assignSeat, releaseSeat, countAvailableSeats } = seatsFeature;
const { isFlightOpen } = flightHelpers;
const PREFERRED_LAST_ROW = 3;

// Entrada: passageiros e código do voo. Saída: passageiros do voo que já fizeram check-in.
function getCheckedIn(passengers, flightCode) {
  return passengers.filter((passenger) => passenger.flightCode === flightCode && passenger.checkedIn);
}

// Entrada: voos e passageiros. Saída: código do primeiro voo aberto com check-in feito (ou o primeiro voo).
function pickInitialFlight(flights, passengers) {
  const open = flights.filter(isFlightOpen);
  const withCheckIn = open.find((flight) => getCheckedIn(passengers, flight.code).length > 0);
  return (withCheckIn ?? open[0] ?? flights[0]).code;
}

export default function useSeatSelection() {
  const { flights, passengers, refresh } = useAirport();
  const [flightCode, setFlightCode] = useState(() => pickInitialFlight(flights, passengers));
  const [passengerId, setPassengerId] = useState(() => getCheckedIn(passengers, flightCode)[0]?.id ?? '');
  const [pendingSeat, setPendingSeat] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const flight = flights.find((item) => item.code === flightCode);
  const checkedInPassengers = getCheckedIn(passengers, flightCode);
  const passenger = checkedInPassengers.find((item) => item.id === passengerId) ?? null;
  const isOpen = isFlightOpen(flight);
  const grid = useMemo(() => buildSeatGrid(flight.rows, flight.seatsPerRow), [flight.rows, flight.seatsPerRow]);
  const occupied = useMemo(() => createOccupiedSet(passengers, flightCode), [passengers, flightCode]);
  const selectedSeat = pendingSeat ?? passenger?.seat ?? null;

  // Entrada: código do voo. Saída: nenhuma. Troca o voo e escolhe o primeiro passageiro com check-in.
  function changeFlight(code) {
    setFlightCode(code);
    setPassengerId(getCheckedIn(passengers, code)[0]?.id ?? '');
    setPendingSeat(null);
    setFeedback(null);
  }

  // Entrada: id do passageiro. Saída: nenhuma.
  function changePassenger(id) {
    setPassengerId(id);
    setPendingSeat(null);
    setFeedback(null);
  }

  // Entrada: assento clicado. Saída: nenhuma. Clicar no próprio assento desfaz a seleção pendente.
  function selectSeat(seatId) {
    setPendingSeat(seatId === passenger?.seat ? null : seatId);
  }

  // Entrada: nenhuma. Saída: nenhuma. Reserva o assento pendente e mostra a mensagem da lógica.
  function confirmSeat() {
    const result = assignSeat(occupied, passenger, pendingSeat);
    refresh();
    setFeedback({ ok: result.ok, message: result.message, id: Date.now() });
    if (result.ok) setPendingSeat(null);
  }

  // Entrada: nenhuma. Saída: nenhuma. Libera o assento atual (a lógica não devolve mensagem).
  function releaseCurrentSeat() {
    const seatId = passenger.seat;
    releaseSeat(occupied, passenger);
    refresh();
    setPendingSeat(null);
    setFeedback({ ok: true, message: `Assento ${seatId} liberado.`, id: Date.now() });
  }

  // Entrada: id do assento. Saída: 'selected' | 'occupied' | 'preferred' | 'free'.
  function getSeatStatus(seatId) {
    if (seatId === selectedSeat) return 'selected';
    if (occupied.has(seatId) && seatId !== passenger?.seat) return 'occupied';
    return parseInt(seatId, 10) <= PREFERRED_LAST_ROW ? 'preferred' : 'free';
  }

  return {
    flights, flight, isOpen, checkedInPassengers, passenger, grid, pendingSeat, selectedSeat, feedback,
    available: countAvailableSeats(grid, occupied),
    changeFlight, changePassenger, selectSeat, confirmSeat, releaseCurrentSeat, getSeatStatus,
    clearFeedback: () => setFeedback(null),
  };
}
