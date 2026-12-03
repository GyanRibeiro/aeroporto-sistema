// Funcionalidade 4 — Bagagens e desfazer — F4
// O porão de cada voo é uma pilha: a última mala que entra é a primeira que sai.
// O histórico de ações também é uma pilha: o "Desfazer" anula a ação mais recente.
const { flights, baggage } = require('../../data/mockData.js');
const { isFlightOpen } = require('../../helpers/flights.js');
const { generateBaggageTag } = require('../../helpers/format.js');
const { createStack, push, pop, peek, isEmpty, toArray } = require('../../structures/stack.js');

// Regra 2: limites por passageiro e por mala.
const MAX_BAGS_PER_PASSENGER = 2;
const MAX_WEIGHT_KG = 23;

// Um porão (pilha) para cada voo do mock.
const holdsByFlight = {};
for (const flight of flights) {
  holdsByFlight[flight.code] = createStack();
}

// Histórico único de ações, usado pelo "Desfazer".
const actionHistory = createStack();

// Contador das etiquetas. Só cresce, então nenhuma etiqueta se repete (regra 3).
let tagCounter = 0;

// Entrada: passageiro. Saída: quantas malas ele já despachou.
function countPassengerBags(passenger) {
  return baggage.filter((bag) => bag.passengerId === passenger.id).length;
}

// Entrada: passageiro e peso. Saída: mensagem de erro ou null se puder despachar (regras 1 e 2).
function validateBaggage(passenger, weightKg) {
  if (!passenger) {
    return 'Passageiro não encontrado.';
  }

  if (!passenger.checkedIn) {
    return 'O passageiro precisa fazer check-in antes de despachar bagagem.';
  }

  const flight = flights.find((item) => item.code === passenger.flightCode);
  if (!flight || !isFlightOpen(flight)) {
    return 'O voo já partiu ou foi cancelado. Não é possível despachar bagagem.';
  }

  if (typeof weightKg !== 'number' || !(weightKg > 0)) {
    return 'Informe um peso válido, maior que zero.';
  }

  if (weightKg > MAX_WEIGHT_KG) {
    return `A mala passa do limite de ${MAX_WEIGHT_KG} kg.`;
  }

  if (countPassengerBags(passenger) >= MAX_BAGS_PER_PASSENGER) {
    return `Limite de ${MAX_BAGS_PER_PASSENGER} malas por passageiro atingido.`;
  }

  return null;
}

// Entrada: passageiro e peso da mala em kg.
// Saída: { ok, message, baggage }. Se der certo, a mala vai para o topo do porão do voo
// e a ação fica registrada no histórico para poder ser desfeita.
function checkBaggage(passenger, weightKg) {
  const error = validateBaggage(passenger, weightKg);
  if (error) {
    return { ok: false, message: error, baggage: null };
  }

  tagCounter += 1;
  const bag = {
    tag: generateBaggageTag(tagCounter),
    passengerId: passenger.id,
    flightCode: passenger.flightCode,
    weightKg,
  };

  push(holdsByFlight[bag.flightCode], bag);
  push(actionHistory, { type: 'check', baggage: bag });
  baggage.push(bag);

  return { ok: true, message: `Mala ${bag.tag} despachada.`, baggage: bag };
}

// Entrada: mala. Saída: nenhuma. Tira a mala da lista compartilhada (libera a cota do passageiro).
function removeFromBaggageList(bag) {
  const index = baggage.indexOf(bag);
  if (index !== -1) {
    baggage.splice(index, 1);
  }
}

// Entrada: código do voo. Saída: mala do topo do porão (removida) ou null.
// Regra 4: só descarrega depois que o voo partiu (departed), sempre pelo topo.
function unloadNextBaggage(flightCode) {
  const flight = flights.find((item) => item.code === flightCode);
  if (!flight || flight.status !== 'departed') {
    return null;
  }

  return pop(holdsByFlight[flightCode]);
}

// Entrada: nenhuma. Saída: { ok, message, baggage }.
// Regra 5: tira a última ação do histórico e remove a mala do topo do porão.
// Enquanto o voo está aberto nada foi descarregado, então essa mala é sempre o topo do porão.
function undoLastAction() {
  if (isEmpty(actionHistory)) {
    return { ok: false, message: 'Nada para desfazer.', baggage: null };
  }

  const bag = peek(actionHistory).baggage;
  const flight = flights.find((item) => item.code === bag.flightCode);
  if (!isFlightOpen(flight)) {
    return { ok: false, message: `O voo ${bag.flightCode} já partiu. Não dá para desfazer.`, baggage: null };
  }

  pop(actionHistory);
  pop(holdsByFlight[bag.flightCode]);
  removeFromBaggageList(bag);

  return { ok: true, message: `Despacho da mala ${bag.tag} desfeito.`, baggage: bag };
}

// Entrada: nenhuma. Saída: true se há alguma ação para desfazer (habilita o botão "Desfazer").
function canUndo() {
  return !isEmpty(actionHistory);
}

// Entrada: código do voo. Saída: array das malas do porão, do topo para a base (para a tela).
function getHold(flightCode) {
  const hold = holdsByFlight[flightCode];
  return hold ? toArray(hold) : [];
}

// Entrada: código do voo. Saída: { count, totalWeightKg } das malas que estão no porão.
function getHoldTotals(flightCode) {
  const bags = getHold(flightCode);
  const totalWeightKg = bags.reduce((sum, bag) => sum + bag.weightKg, 0);
  return { count: bags.length, totalWeightKg };
}

module.exports = {
  checkBaggage,
  unloadNextBaggage,
  undoLastAction,
  canUndo,
  getHold,
  getHoldTotals,
};
