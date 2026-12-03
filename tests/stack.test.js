// Testes da Pilha (Stack) — F4
// Rodar com: node tests/stack.test.js
const { createStack, push, pop, peek, isEmpty, toArray } = require('../src/structures/stack.js');

let failures = 0;

// Entrada: condição testada e mensagem. Saída: nenhuma. Registra a falha no console e conta.
// console.assert sozinho só avisa; o contador faz o teste terminar com erro (exit code 1).
function assert(condition, message) {
  console.assert(condition, message);
  if (!condition) {
    failures += 1;
  }
}

// --- Pilha nova e pilha vazia ---
const stack = createStack();
assert(stack.size === 0 && isEmpty(stack), 'Uma pilha nova deve estar vazia.');
assert(pop(stack) === null, 'pop em pilha vazia deve devolver null.');
assert(peek(stack) === null, 'peek em pilha vazia deve devolver null.');
assert(stack.size === 0, 'pop em pilha vazia não deve deixar o tamanho negativo.');

// --- push de 3 itens: size atualiza a cada operação ---
push(stack, 'A');
assert(stack.size === 1, 'O tamanho deve ser 1 após o primeiro push.');
push(stack, 'B');
assert(stack.size === 2, 'O tamanho deve ser 2 após o segundo push.');
push(stack, 'C');
assert(stack.size === 3 && !isEmpty(stack), 'O tamanho deve ser 3 após o terceiro push.');

// --- toArray lista do topo para a base ---
assert(toArray(stack).join(',') === 'C,B,A', 'toArray deve listar do topo para a base.');

// --- peek não remove ---
assert(peek(stack) === 'C' && stack.size === 3, 'peek deve mostrar o topo sem remover.');

// --- pop devolve em ordem inversa (LIFO) ---
assert(pop(stack) === 'C' && stack.size === 2, 'C (último a entrar) deve sair primeiro.');
assert(pop(stack) === 'B' && stack.size === 1, 'B deve sair em segundo.');
assert(pop(stack) === 'A' && stack.size === 0, 'A (primeiro a entrar) deve sair por último.');
assert(isEmpty(stack) && stack.top === null, 'A pilha deve ficar vazia depois de tirar tudo.');
assert(pop(stack) === null, 'pop depois de esvaziar deve devolver null.');

// --- a pilha continua funcionando depois de esvaziar ---
push(stack, 'D');
assert(peek(stack) === 'D' && pop(stack) === 'D', 'A pilha deve aceitar itens depois de esvaziar.');

// --- duas pilhas são independentes (porão e histórico usam pilhas separadas) ---
const hold = createStack();
const history = createStack();
push(hold, 'BAG-0001');
assert(hold.size === 1 && isEmpty(history), 'Mexer em uma pilha não deve afetar outra.');

process.exitCode = failures ? 1 : 0;
if (!failures) {
  console.log('Testes da pilha passaram.');
}
