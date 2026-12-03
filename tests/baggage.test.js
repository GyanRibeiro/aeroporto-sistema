// Testes da Funcionalidade 4 — Bagagens e desfazer
// Rodar com: node tests/baggage.test.js
// Os testes seguem uma ordem: o porão e o histórico ficam em memória entre um passo e outro.
const { flights, passengers } = require('../src/data/mockData.js');
const { checkInPassenger } = require('../src/features/checkin/index.js');
const {
  checkBaggage,
  unloadNextBaggage,
  undoLastAction,
  canUndo,
  getHold,
  getHoldTotals,
} = require('../src/features/baggage/index.js');

let failures = 0;

// Entrada: condição testada e mensagem. Saída: nenhuma. Registra a falha no console e conta.
function assert(condition, message) {
  console.assert(condition, message);
  if (!condition) {
    failures += 1;
  }
}

// Entrada: id do passageiro. Saída: objeto do passageiro no mock.
function getPassenger(id) {
  return passengers.find((passenger) => passenger.id === id);
}

// Entrada: array de malas. Saída: etiquetas separadas por vírgula (para comparar ordens).
function tagsOf(bags) {
  return bags.map((bag) => bag && bag.tag).join(',');
}

// --- Pilha vazia: desfazer e descarregar não geram erro ---
assert(!canUndo(), 'Sem despachos, não deve haver o que desfazer.');
assert(undoLastAction().ok === false, 'Desfazer com histórico vazio deve devolver ok false.');
assert(unloadNextBaggage('LA3045') === null, 'Descarregar porão vazio deve devolver null.');
assert(getHoldTotals('LA3045').count === 0, 'Porão novo deve começar vazio.');

// --- Regra 1: só despacha quem fez check-in, em voo aberto ---
const ana = getPassenger('P001');     // LA3045, sem prioridade
const carlos = getPassenger('P002');  // LA3045, idoso
const maria = getPassenger('P003');   // LA3045, gestante

assert(checkBaggage(ana, 10).ok === false, 'Sem check-in não deve despachar.');
assert(checkBaggage(null, 10).ok === false, 'Passageiro inexistente não deve despachar.');

const departedPassenger = getPassenger('P019'); // LA9001 já partiu
departedPassenger.checkedIn = true;
assert(checkBaggage(departedPassenger, 10).ok === false, 'Voo que já partiu não deve aceitar bagagem.');
departedPassenger.checkedIn = false;

checkInPassenger('P001');
checkInPassenger('P002');
checkInPassenger('P003');

// --- Regra 2: limite de 23 kg por mala ---
assert(checkBaggage(ana, 25).ok === false, 'Mala de 25 kg deve ser recusada.');
assert(checkBaggage(ana, 0).ok === false, 'Peso zero deve ser recusado.');
assert(checkBaggage(ana, 'abc').ok === false, 'Peso que não é número deve ser recusado.');
assert(getHoldTotals('LA3045').count === 0, 'Malas recusadas não devem entrar no porão.');

// --- Regra 3: etiquetas únicas e em sequência (malas A, B, C) ---
const bagA = checkBaggage(ana, 10);
const bagB = checkBaggage(carlos, 12);
const bagC = checkBaggage(maria, 23); // 23 kg é exatamente o limite: deve aceitar
assert(bagA.ok && bagB.ok && bagC.ok, 'Malas válidas devem ser despachadas.');
assert(
  tagsOf([bagA.baggage, bagB.baggage, bagC.baggage]) === 'BAG-0001,BAG-0002,BAG-0003',
  'As etiquetas devem ser BAG-0001, BAG-0002 e BAG-0003.',
);
assert(bagA.baggage.flightCode === 'LA3045', 'A mala deve ficar no voo do passageiro.');

// --- Porão mostra do topo para a base, e os totais batem ---
assert(tagsOf(getHold('LA3045')) === 'BAG-0003,BAG-0002,BAG-0001', 'A última mala deve estar no topo.');
const totals = getHoldTotals('LA3045');
assert(totals.count === 3 && totals.totalWeightKg === 45, 'Totais devem ser 3 malas e 45 kg.');

// --- Regra 2: terceira mala do mesmo passageiro ---
assert(checkBaggage(ana, 5).ok, 'A segunda mala da Ana deve ser aceita.');
assert(checkBaggage(ana, 5).ok === false, 'A terceira mala do mesmo passageiro deve ser recusada.');

// --- Regra 5: desfazer logo após despachar remove a mala e atualiza os totais ---
assert(canUndo(), 'Depois de despachar, deve haver o que desfazer.');
const undo = undoLastAction();
assert(undo.ok && undo.baggage.tag === 'BAG-0004', 'Desfazer deve remover a última mala despachada.');
const totalsAfterUndo = getHoldTotals('LA3045');
assert(totalsAfterUndo.count === 3 && totalsAfterUndo.totalWeightKg === 45, 'Totais devem voltar a 3 malas e 45 kg.');
assert(checkBaggage(ana, 7).ok, 'Depois de desfazer, a Ana deve poder despachar de novo.');
assert(undoLastAction().ok, 'Desfazer a mala de 7 kg da Ana.');

// --- Regra 4: descarregar só depois de departed ---
assert(unloadNextBaggage('LA3045') === null, 'Não deve descarregar antes de o voo partir.');
assert(getHoldTotals('LA3045').count === 3, 'Tentativa recusada não deve tirar malas do porão.');

flights.find((flight) => flight.code === 'LA3045').status = 'departed';
assert(undoLastAction().ok === false, 'Depois que o voo partiu, não deve desfazer.');

// --- Descarregar A, B, C devolve C, B, A ---
const unloaded = [unloadNextBaggage('LA3045'), unloadNextBaggage('LA3045'), unloadNextBaggage('LA3045')];
assert(tagsOf(unloaded) === 'BAG-0003,BAG-0002,BAG-0001', 'Descarregar deve devolver C, B, A.');
assert(unloadNextBaggage('LA3045') === null, 'Porão vazio deve devolver null sem erro.');
assert(getHoldTotals('LA3045').totalWeightKg === 0, 'Depois de descarregar tudo, o peso deve ser 0.');

// --- Voo inexistente não quebra ---
assert(unloadNextBaggage('XX0000') === null, 'Voo inexistente deve devolver null.');
assert(getHoldTotals('XX0000').count === 0, 'Voo inexistente deve ter totais zerados.');

process.exitCode = failures ? 1 : 0;
if (!failures) {
  console.log('Testes das bagagens passaram.');
}
