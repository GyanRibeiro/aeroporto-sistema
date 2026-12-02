// Rodar com: node tests/queue.test.js
const { createQueue, enqueue, dequeue, peek, isEmpty, toArray } = require('../src/structures/queue.js');

const queue = createQueue();
let failures = 0;

// Entrada: condição testada e mensagem. Saída: nenhuma. Registra falhas no console.
function assert(condition, message) {
  console.assert(condition, message);
  if (!condition) {
    failures += 1;
  }
}

assert(queue.size === 0 && isEmpty(queue), 'Uma fila nova deve estar vazia.');
assert(dequeue(queue) === null, 'Remover de uma fila vazia deve devolver null.');
assert(peek(queue) === null, 'Consultar uma fila vazia deve devolver null.');

enqueue(queue, 'A');
assert(queue.size === 1, 'O tamanho deve ser 1 após a primeira inserção.');
enqueue(queue, 'B');
assert(queue.size === 2, 'O tamanho deve ser 2 após a segunda inserção.');
enqueue(queue, 'C');
assert(queue.size === 3 && !isEmpty(queue), 'O tamanho deve ser 3 após a terceira inserção.');

assert(toArray(queue).join(',') === 'A,B,C', 'A listagem deve respeitar a ordem de chegada.');
assert(peek(queue) === 'A' && queue.size === 3, 'peek deve consultar sem remover.');
assert(dequeue(queue) === 'A' && queue.size === 2, 'A deve sair primeiro.');
assert(dequeue(queue) === 'B' && queue.size === 1, 'B deve sair em segundo.');
assert(dequeue(queue) === 'C' && queue.size === 0, 'C deve sair em terceiro.');
assert(queue.first === null && queue.last === null, 'A fila vazia deve limpar as duas pontas.');

enqueue(queue, 'D');
assert(peek(queue) === 'D' && dequeue(queue) === 'D', 'A fila deve aceitar itens depois de esvaziar.');

process.exitCode = failures ? 1 : 0;
if (!failures) {
  console.log('Testes da fila passaram.');
}
