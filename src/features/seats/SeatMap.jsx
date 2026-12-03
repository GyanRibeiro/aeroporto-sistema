/*
 * SeatMap — mapa do avião em formato de fuselagem (DESIGN.md 5.3 e 8): letras das colunas
 * no topo, número da fileira em cada linha e corredor entre as metades.
 * Teclado: Tab entra no mapa; setas movem entre assentos; Home/End vão ao início/fim da fileira.
 * Props:
 *  - grid: array de fileiras com ids de assento (saída de buildSeatGrid)
 *  - getSeatStatus: (seatId) => 'free' | 'occupied' | 'preferred' | 'selected'
 *  - selectedSeat: assento selecionado (recebe o Tab ao entrar no mapa)
 *  - locked: bloqueia a escolha (sem passageiro ou voo encerrado)
 *  - describedBy: id do texto que explica o bloqueio (opcional)
 *  - onSelect: (seatId) => void
 */
import { useRef, useState } from 'react';
import Seat from './Seat.jsx';
import './Seats.css';

// Entrada: id do assento (ex.: "12C"). Saída: letra da coluna ("C").
const getLetter = (seatId) => seatId.replace(/^\d+/, '');

export default function SeatMap({ grid, getSeatStatus, selectedSeat, locked, describedBy, onSelect }) {
  const seatRefs = useRef({});
  const [focusedSeat, setFocusedSeat] = useState(null);
  const allSeats = grid.flat();
  const activeSeat = [focusedSeat, selectedSeat].find((id) => id && allSeats.includes(id)) ?? grid[0][0];
  const aisleIndex = Math.floor(grid[0].length / 2);

  // Entrada: evento de teclado. Saída: nenhuma. Move o foco para o assento vizinho.
  function handleKeyDown(event) {
    const row = grid.findIndex((seats) => seats.includes(activeSeat));
    const col = grid[row].indexOf(activeSeat);
    const moves = {
      ArrowRight: [row, col + 1],
      ArrowLeft: [row, col - 1],
      ArrowDown: [row + 1, col],
      ArrowUp: [row - 1, col],
      Home: [row, 0],
      End: [row, grid[row].length - 1],
    };
    if (!moves[event.key]) return;

    event.preventDefault();
    const [nextRow, nextCol] = moves[event.key];
    const nextSeat = grid[nextRow]?.[nextCol];
    if (nextSeat) {
      setFocusedSeat(nextSeat);
      seatRefs.current[nextSeat]?.focus();
    }
  }

  return (
    <div className="fuselage">
      <div
        role="grid"
        aria-label="Mapa de assentos"
        aria-describedby={describedBy}
        className="seat-map"
        onKeyDown={handleKeyDown}
      >
        <div role="row" className="seat-map__row seat-map__row--header">
          <div role="columnheader" className="seat-map__row-label">
            <span className="visually-hidden">Fileira</span>
          </div>
          {grid[0].map((seatId, index) => (
            <div
              key={seatId}
              role="columnheader"
              className={`seat-map__letter${index === aisleIndex ? ' seat-map__cell--aisle' : ''}`}
            >
              {getLetter(seatId)}
            </div>
          ))}
        </div>

        {grid.map((seats, rowIndex) => (
          <div key={seats[0]} role="row" className="seat-map__row">
            <div role="rowheader" className="seat-map__row-label">{rowIndex + 1}</div>
            {seats.map((seatId, index) => (
              <Seat
                key={seatId}
                seatId={seatId}
                status={getSeatStatus(seatId)}
                locked={locked}
                isActive={seatId === activeSeat}
                aisleBefore={index === aisleIndex}
                buttonRef={(element) => { seatRefs.current[seatId] = element; }}
                onSelect={onSelect}
                onFocus={setFocusedSeat}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
