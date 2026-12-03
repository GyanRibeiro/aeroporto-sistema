// Entrada: nenhuma. Saída: uma fila ligada vazia.
function createQueue() {
  return { first: null, last: null, size: 0 };
}

// Entrada: fila e item. Saída: nenhuma. Insere o item no fim da fila.
function enqueue(queue, item) {
  const node = { value: item, next: null };

  if (queue.last) {
    queue.last.next = node;
  } else {
    queue.first = node;
  }

  queue.last = node;
  queue.size += 1;
}

// Entrada: fila. Saída: item removido do início ou null.
function dequeue(queue) {
  if (isEmpty(queue)) {
    return null;
  }

  const first = queue.first;
  queue.first = first.next;
  queue.size -= 1;

  if (isEmpty(queue)) {
    queue.last = null;
  }

  return first.value;
}

// Entrada: fila. Saída: primeiro item ou null, sem remover.
function peek(queue) {
  return queue.first ? queue.first.value : null;
}

// Entrada: fila. Saída: true se estiver vazia.
function isEmpty(queue) {
  return queue.size === 0;
}

// Entrada: fila. Saída: array dos itens na ordem em que serão removidos.
function toArray(queue) {
  const items = [];
  let node = queue.first;

  while (node) {
    items.push(node.value);
    node = node.next;
  }

  return items;
}

module.exports = { createQueue, enqueue, dequeue, peek, isEmpty, toArray };
