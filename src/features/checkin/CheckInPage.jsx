/*
 * CheckInPage (feature) — check-in à esquerda e fila de embarque à direita (DESIGN.md 5.2).
 * Lê os voos do estado compartilhado e chama refresh() após o check-in, para as outras abas.
 * Props: nenhuma.
 */
import { useState } from 'react';
import { Plane } from 'lucide-react';
import { useAirport } from '../../state/AirportContext.jsx';
import Alert from '../../ui/Alert.jsx';
import Card from '../../ui/Card.jsx';
import Select from '../../ui/Select.jsx';
import StatusBadge from '../../ui/StatusBadge.jsx';
import checkin from './index.js';
import CheckInForm from './CheckInForm.jsx';
import BoardingQueueList from './BoardingQueueList.jsx';
import CallNextButton from './CallNextButton.jsx';
import PassengerCard from './PassengerCard.jsx';
import './CheckIn.css';

const { checkInPassenger, callNextPassenger, getBoardingLine } = checkin;

// Entrada: nenhuma. Saída: formulário e painel de embarque com a fila do voo escolhido.
export default function CheckInPage() {
  const { flights, refresh } = useAirport();
  const [flightCode, setFlightCode] = useState(
    () => (flights.find((flight) => flight.status === 'boarding') ?? flights[0]).code,
  );
  const [boardingLine, setBoardingLine] = useState(() => getBoardingLine(flightCode));
  const [checkInResult, setCheckInResult] = useState(null);
  const [calledPassenger, setCalledPassenger] = useState(null);
  const [boardingMessage, setBoardingMessage] = useState('');

  const flight = flights.find((item) => item.code === flightCode);
  const flightOptions = flights.map((item) => ({
    value: item.code,
    label: `${item.code} · ${item.origin} → ${item.destination}`,
  }));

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
    setCheckInResult({ ...result, id: Date.now() });
    refresh();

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
      <Card title="Check-in de passageiros" className="checkin-panel">
        <CheckInForm onCheckIn={handleCheckIn} onSearch={() => setCheckInResult(null)} />
        {checkInResult && (
          <Alert
            key={checkInResult.id}
            variant={checkInResult.ok ? 'success' : 'error'}
            onClose={() => setCheckInResult(null)}
          >
            {checkInResult.message}
          </Alert>
        )}
      </Card>

      <Card title="Fila de embarque" className="checkin-panel">
        <Select
          id="boarding-flight"
          label="Voo"
          icon={Plane}
          options={flightOptions}
          value={flightCode}
          onChange={(event) => selectFlight(event.target.value)}
        />
        <div className="flight-details">
          <span>Portão <strong>{flight.gate}</strong></span>
          <StatusBadge status={flight.status} />
        </div>
        <BoardingQueueList passengers={boardingLine} emptyMessage={boardingMessage} />
        <CallNextButton
          canCall={flight.status === 'boarding'}
          isQueueEmpty={boardingLine.length === 0}
          onCallNext={handleCallNext}
        />

        <div role="status">
          {calledPassenger && (
            <div className="called-passenger">
              <h3 className="called-passenger__title">Último passageiro chamado</h3>
              <PassengerCard passenger={calledPassenger} headingLevel={4} />
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
