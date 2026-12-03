// Rodar com: node tests/checkin.test.js
const { flights, passengers } = require('../src/data/mockData.js');
const {
  callNextPassenger,
  checkInPassenger,
  getBoardingLine,
  searchPassengers,
} = require('../src/features/checkin/index.js');

let failures = 0;

// Entrada: condição testada e mensagem. Saída: nenhuma. Registra falhas no console.
function assert(condition, message) {
  console.assert(condition, message);
  if (!condition) {
    failures += 1;
  }
}

assert(searchPassengers('ricardo')[0]?.id === 'P006', 'A busca deve aceitar parte do nome.');
assert(searchPassengers('Joao')[0]?.id === 'P004', 'A busca deve aceitar nomes digitados sem acento.');
assert(searchPassengers('111.222.333-07')[0]?.id === 'P007', 'A busca deve aceitar documento formatado.');
assert(searchPassengers('11122233307')[0]?.id === 'P007', 'A busca deve aceitar documento sem pontuação.');
assert(searchPassengers('  ').length === 0, 'A busca vazia deve devolver uma lista vazia.');

assert(!checkInPassenger('P999').ok, 'Passageiro inexistente deve ser recusado.');
assert(!checkInPassenger('P019').ok, 'Passageiro de voo que partiu deve ser recusado.');

const cancelledPassenger = { ...passengers[0], id: 'P021', flightCode: 'LA1100' };
passengers.push(cancelledPassenger);
assert(!checkInPassenger('P021').ok && !cancelledPassenger.checkedIn, 'Voo cancelado deve recusar check-in.');
passengers.pop();

assert(checkInPassenger('P006').ok, 'Ricardo deve conseguir fazer check-in.');
assert(checkInPassenger('P008').ok, 'Lucas deve entrar no fim da fila comum.');
assert(checkInPassenger('P007').ok, 'Beatriz deve entrar na fila prioritária.');
assert(!checkInPassenger('P006').ok, 'Check-in repetido deve ser recusado.');
assert(
  getBoardingLine('LA2001').map((passenger) => passenger.id).join(',') === 'P007,P006,P008',
  'A fila deve listar prioritários primeiro, com FIFO dentro de cada nível e sem duplicar.',
);
assert(passengers.find((passenger) => passenger.id === 'P006').checkedIn, 'O mock compartilhado deve refletir o check-in.');

assert(callNextPassenger('LA2001')?.id === 'P007', 'Beatriz deve ser chamada antes dos comuns.');
assert(callNextPassenger('LA2001')?.id === 'P006', 'Ricardo deve ser o primeiro comum.');
assert(callNextPassenger('LA2001')?.id === 'P008', 'Lucas deve ser o segundo comum.');
assert(callNextPassenger('LA2001') === null, 'Fila vazia deve devolver null.');
assert(!checkInPassenger('P006').ok, 'Quem foi chamado continua com check-in feito.');

assert(checkInPassenger('P001').ok && checkInPassenger('P003').ok && checkInPassenger('P002').ok
  && checkInPassenger('P005').ok, 'Voo dentro do horário deve aceitar check-ins comuns e prioritários.');
assert(checkInPassenger('P011').ok, 'Voo atrasado deve aceitar check-in.');
assert(callNextPassenger('LA3045') === null, 'Voo fora de embarque não deve chamar passageiros.');
assert(getBoardingLine('LA2001').length === 0, 'A fila de outro voo deve permanecer vazia.');
assert(
  getBoardingLine('LA3045').map((passenger) => passenger.id).join(',') === 'P003,P002,P005,P001',
  'Gestante, idoso e PcD devem ser listados na mesma ordem em que fizeram check-in.',
);

flights.find((flight) => flight.code === 'LA3045').status = 'boarding';
assert(callNextPassenger('LA3045')?.id === 'P003', 'Gestante que chegou primeiro deve ser chamada primeiro.');
assert(callNextPassenger('LA3045')?.id === 'P002', 'Idoso que chegou em segundo deve ser chamado em segundo.');
assert(callNextPassenger('LA3045')?.id === 'P005', 'PcD deve ser chamado antes do passageiro comum.');
assert(callNextPassenger('LA3045')?.id === 'P001', 'Passageiro comum deve sair depois dos prioritários.');
assert(callNextPassenger('INVALIDO') === null, 'Voo desconhecido deve devolver null.');
assert(getBoardingLine('INVALIDO').length === 0, 'Voo desconhecido deve devolver lista vazia.');

process.exitCode = failures ? 1 : 0;
if (!failures) {
  console.log('Testes do check-in e do embarque passaram.');
}
