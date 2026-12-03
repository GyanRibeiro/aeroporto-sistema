/*
 * CheckBaggageForm — card "Despachar bagagem" (DESIGN.md 5.4): voo, passageiro, peso em kg
 * e botão primary "Despachar". As regras (check-in, peso, limite de malas) ficam na lógica,
 * que devolve a mensagem exibida no Alert.
 * Props:
 *  - flights / flight: lista de voos e voo escolhido
 *  - passengers: passageiros do voo escolhido
 *  - passengerId: id do passageiro escolhido
 *  - countBags: (id) => número de malas já despachadas pelo passageiro
 *  - feedback: { ok, message, id } ou null
 *  - onFlightChange / onPassengerChange: trocas de seleção
 *  - onDispatch: (peso) => boolean, true se despachou
 *  - onCloseFeedback: fecha o Alert
 */
import { useState } from 'react';
import { Luggage, Plane, User, Weight } from 'lucide-react';
import Alert from '../../ui/Alert.jsx';
import Button from '../../ui/Button.jsx';
import Card from '../../ui/Card.jsx';
import Input from '../../ui/Input.jsx';
import Select from '../../ui/Select.jsx';
import './Baggage.css';

export default function CheckBaggageForm({
  flights, flight, passengers, passengerId, countBags, feedback,
  onFlightChange, onPassengerChange, onDispatch, onCloseFeedback,
}) {
  const [weight, setWeight] = useState('');
  const flightOptions = flights.map((item) => ({ value: item.code, label: `${item.code} · ${item.origin} → ${item.destination}` }));
  const passengerOptions = passengers.map((item) => {
    const bags = countBags(item.id);
    const detail = item.checkedIn ? `${bags} ${bags === 1 ? 'mala' : 'malas'}` : 'sem check-in';
    return { value: item.id, label: `${item.name} · ${detail}` };
  });

  // Entrada: evento do formulário. Saída: nenhuma. Envia o peso (NaN se vazio) e limpa o campo se der certo.
  function handleSubmit(event) {
    event.preventDefault();
    const weightKg = weight === '' ? Number.NaN : Number(weight);
    if (onDispatch(weightKg)) setWeight('');
  }

  return (
    <Card title="Despachar bagagem" className="baggage-form">
      <form className="baggage-form__fields" onSubmit={handleSubmit}>
        <Select
          id="baggage-flight"
          label="Voo"
          icon={Plane}
          options={flightOptions}
          value={flight.code}
          onChange={(event) => onFlightChange(event.target.value)}
        />
        <Select
          id="baggage-passenger"
          label="Passageiro"
          icon={User}
          options={passengerOptions}
          placeholder={passengers.length === 0 ? 'Nenhum passageiro neste voo' : undefined}
          value={passengerId}
          disabled={passengers.length === 0}
          onChange={(event) => onPassengerChange(event.target.value)}
        />
        <Input
          id="baggage-weight"
          label="Peso (kg)"
          icon={Weight}
          type="number"
          inputMode="decimal"
          step="0.1"
          placeholder="Ex.: 18"
          helpText="Até 2 malas de 23 kg por passageiro."
          value={weight}
          onChange={(event) => setWeight(event.target.value)}
        />
        <Button type="submit" icon={Luggage} fullWidth disabled={!passengerId}>
          Despachar
        </Button>
      </form>

      {feedback && (
        <Alert key={feedback.id} variant={feedback.ok ? 'success' : 'error'} onClose={onCloseFeedback}>
          {feedback.message}
        </Alert>
      )}
    </Card>
  );
}
