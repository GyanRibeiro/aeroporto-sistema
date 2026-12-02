import { useState } from 'react';
import mockData from '../../data/mockData.js';
import checkin from './index.js';
import CheckInForm from './CheckInForm.jsx';
import BoardingQueueList from './BoardingQueueList.jsx';
import CallNextButton from './CallNextButton.jsx';
import PassengerCard from './PassengerCard.jsx';

const { flights } = mockData;
const { checkInPassenger, callNextPassenger, getBoardingLine } = checkin;
const initialFlight = flights.find((flight) => flight.status === 'boarding') ?? flights[0];

const statusLabels = {
  on_time: 'No horário',
  delayed: 'Atrasado',
  boarding: 'Em embarque',
  cancelled: 'Cancelado',
  departed: 'Partiu',
};

// Entrada: nenhuma. Saída: formulário e painel de embarque com a fila do voo escolhido.
export default function CheckInPage() {
  const [flightCode, setFlightCode] = useState(initialFlight.code);
  const [boardingLine, setBoardingLine] = useState(() => getBoardingLine(initialFlight.code));
  const [checkInResult, setCheckInResult] = useState(null);
  const [calledPassenger, setCalledPassenger] = useState(null);
  const [boardingMessage, setBoardingMessage] = useState('');

  const flight = flights.find((item) => item.code === flightCode);

  // Entrada: código do voo. Saída: nenhuma. Atualiza a fila exibida.
  function selectFlight(code) {
    setFlightCode(code);
    setBoardingLine(getBoardingLine(code));
    setCalledPassenger(null);
    setBoardingMessage('');
  }

  // Entrada: passageiro escolhido. Saída: nenhuma. Exibe o resultado e a fila atualizada.
  function handleCheckIn(passenger) {
    const result = checkInPassenger(passenger.id);
    setCheckInResult(result);

    if (result.ok) {
      if (flightCode === passenger.flightCode) {
        setBoardingLine(getBoardingLine(flightCode));
        setBoardingMessage('');
      } else {
        selectFlight(passenger.flightCode);
      }
    }
  }

  // Entrada: nenhuma. Saída: nenhuma. Mostra quem foi chamado ou a mensagem de fila vazia.
  function handleCallNext() {
    const passenger = callNextPassenger(flightCode);
    setBoardingLine(getBoardingLine(flightCode));

    if (passenger) {
      setCalledPassenger(passenger);
      setBoardingMessage('');
    } else {
      setBoardingMessage('Nenhum passageiro na fila');
    }
  }

  return (
    <div className="checkin-layout">
      <section className="checkin-panel" aria-labelledby="checkin-heading">
        <h2 id="checkin-heading">Check-in de passageiros</h2>
        <CheckInForm onCheckIn={handleCheckIn} onSearch={() => setCheckInResult(null)} />
        <div role="status">
          {checkInResult && (
            <p className={checkInResult.ok ? 'notice notice-success' : 'notice notice-error'}>
              {checkInResult.message}
            </p>
          )}
        </div>
      </section>

      <section className="checkin-panel" aria-labelledby="boarding-heading">
        <h2 id="boarding-heading">Fila de embarque</h2>
        <label htmlFor="boarding-flight">Voo</label>
        <select id="boarding-flight" value={flightCode} onChange={(event) => selectFlight(event.target.value)}>
          {flights.map((item) => (
            <option key={item.code} value={item.code}>
              {item.code} · {item.origin} → {item.destination}
            </option>
          ))}
        </select>

        <div className="flight-details">
          <span>Portão {flight.gate}</span>
          <span className="badge" data-boarding={flight.status === 'boarding'}>
            {statusLabels[flight.status]}
          </span>
        </div>
        <BoardingQueueList passengers={boardingLine} emptyMessage={boardingMessage} />
        <CallNextButton canCall={flight.status === 'boarding'} onCallNext={handleCallNext} />

        <div role="status">
          {calledPassenger && (
            <div className="called-passenger">
              <h3>Último passageiro chamado</h3>
              <PassengerCard passenger={calledPassenger} />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
