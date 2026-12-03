// Estrutura: Pilha (Stack) — F4
// Pilha feita do zero com funções e objetos (sem class).
// Cada nó guarda { value, next }, e "next" aponta para o nó de baixo.
// Inserir e remover acontecem só no topo, por isso as operações são O(1).

// Entrada: nenhuma. Saída: uma pilha vazia { top, size }.
function createStack() {
  return { top: null, size: 0 };
}

// Entrada: pilha e item. Saída: nenhuma. Coloca o item no topo da pilha.
function push(stack, item) {
  const node = { value: item, next: stack.top };
  stack.top = node;
  stack.size += 1;
}

// Entrada: pilha. Saída: item do topo (removido) ou null se a pilha estiver vazia.
function pop(stack) {
  if (isEmpty(stack)) {
    return null;
  }

  const top = stack.top;
  stack.top = top.next;
  stack.size -= 1;
  return top.value;
}

// Entrada: pilha. Saída: item do topo sem remover, ou null se a pilha estiver vazia.
function peek(stack) {
  return stack.top ? stack.top.value : null;
}

// Entrada: pilha. Saída: true se a pilha estiver vazia.
function isEmpty(stack) {
  return stack.size === 0;
}

// Entrada: pilha. Saída: array dos itens do topo para a base (para exibir na tela).
function toArray(stack) {
  const items = [];
  let node = stack.top;

  while (node) {
    items.push(node.value);
    node = node.next;
  }

  return items;
}

module.exports = { createStack, push, pop, peek, isEmpty, toArray };
