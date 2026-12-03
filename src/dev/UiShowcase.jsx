/*
 * UiShowcase — vitrine TEMPORÁRIA dos componentes de src/ui/ (etapa 2).
 * Abre em /?ui. Será removida na etapa 3, quando o layout global entrar.
 * Props: nenhuma.
 */
import { useState } from 'react';
import { Luggage, Search, Undo2, Bell, Plane } from 'lucide-react';
import Button from '../ui/Button.jsx';
import Card from '../ui/Card.jsx';
import Input from '../ui/Input.jsx';
import Pill from '../ui/Pill.jsx';
import Select from '../ui/Select.jsx';
import StatusBadge from '../ui/StatusBadge.jsx';
import { FLIGHT_STATUS_LABELS } from '../constants/flightStatus.js';
import UiShowcaseFeedback from './UiShowcaseFeedback.jsx';
import './UiShowcase.css';

const STATUS_OPTIONS = Object.entries(FLIGHT_STATUS_LABELS).map(([value, label]) => ({ value, label }));

export default function UiShowcase() {
  const [tripType, setTripType] = useState('round');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('on_time');

  return (
    <main className="showcase container">
      <h1 className="text-heading">Vitrine de componentes</h1>
      <p className="text-muted">Página temporária para revisar a etapa 2. Use Tab para conferir o foco.</p>

      <Card title="Botões" action={<Button variant="ghost">+ Ação do card</Button>}>
        <div className="showcase__row">
          <Button>Buscar rotas</Button>
          <Button icon={Luggage}>Despachar</Button>
          <Button disabled>Desabilitado</Button>
          <Button loading>Carregando</Button>
        </div>
        <div className="showcase__row">
          <Button variant="secondary">Descarregar</Button>
          <Button variant="secondary" disabled>Desabilitado</Button>
          <Button variant="ghost" icon={Undo2}>Desfazer último</Button>
          <Button variant="ghost">+ Adicionar cupom</Button>
        </div>
        <div className="showcase__row showcase__dark">
          <Button variant="icon" icon={Bell} aria-label="Notificações" />
          <Button variant="icon" icon={Search} aria-label="Buscar" />
          <Button variant="secondary" inverse>Ver voos</Button>
        </div>
        <Button fullWidth>Fazer check-in (largura total)</Button>
      </Card>

      <Card title="Campos">
        <div className="showcase__grid">
          <Input
            id="demo-name"
            label="Nome ou documento"
            icon={Search}
            placeholder="Ex.: Ana Souza ou 111.222.333-01"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <Input id="demo-weight" label="Peso (kg)" type="number" helpText="Até 2 malas de 23 kg por passageiro." />
          <Input id="demo-error" label="Peso (kg)" defaultValue="30" error="A mala passa do limite de 23 kg." />
          <Input id="demo-disabled" label="Campo desabilitado" disabled defaultValue="Indisponível" />
          <Select
            id="demo-status"
            label="Status"
            icon={Plane}
            options={STATUS_OPTIONS}
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          />
          <Select id="demo-disabled-select" label="Alterar status" options={STATUS_OPTIONS} disabled />
        </div>
      </Card>

      <Card title="Pílulas e badges">
        <div className="showcase__row">
          <Pill selected={tripType === 'round'} onClick={() => setTripType('round')}>Ida e volta</Pill>
          <Pill selected={tripType === 'one-way'} onClick={() => setTripType('one-way')}>Somente ida</Pill>
          <Pill disabled>Desabilitada</Pill>
        </div>
        <div className="showcase__row">
          {Object.keys(FLIGHT_STATUS_LABELS).map((item) => <StatusBadge key={item} status={item} />)}
        </div>
        <div className="showcase__row">
          <StatusBadge tone="highlight">Prioridade</StatusBadge>
          <StatusBadge tone="success">Check-in feito</StatusBadge>
          <StatusBadge tone="info">Direto</StatusBadge>
          <StatusBadge tone="highlight">Próxima a sair</StatusBadge>
        </div>
      </Card>

      <UiShowcaseFeedback />
    </main>
  );
}
