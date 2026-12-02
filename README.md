# Sistema de Aeroporto

Projeto integrador em React, Vite e JavaScript. Esta branch implementa a funcionalidade 1, check-in e fila de embarque. O sistema usa os dados simulados de `src/data/mockData.js` e mantém as alterações em memória durante a sessão da página.

## Como rodar

Use Node.js 20.19+ ou 22.12+.

```sh
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite no terminal. Para gerar a versão de produção, rode `npm run build`.

## Como demonstrar

1. Busque **Ricardo Pereira** ou o documento **111.222.333-06** e clique em **Fazer check-in**. Tente novamente para ver a mensagem de check-in repetido.
2. Busque **Beatriz Alves**, documento **111.222.333-07**, e faça o check-in. Os dois estão no voo **LA2001**, portão 5, já em embarque.
3. Clique em **Chamar próximo**. Beatriz sai primeiro por ter prioridade. Ricardo sai no clique seguinte.
4. Clique mais uma vez para ver **Nenhum passageiro na fila**.
5. Selecione **LA3045** para ver a chamada desabilitada em um voo que ainda está no horário. Para testar o bloqueio de check-in em voo que já partiu, busque **Mariana Teixeira** (voo **LA9001**).

## Lógica e estrutura de dados

A lógica em `src/features/checkin/index.js` usa o mesmo mock e os mesmos auxiliares das demais funcionalidades. O check-in atualiza `passenger.checkedIn` no objeto compartilhado, disponível para a seleção de assentos e o despacho de bagagens. A chamada consulta o status atual do voo.

Cada voo tem uma fila prioritária e outra comum. Idosos, gestantes e pessoas com deficiência entram na prioritária. A chamada só acontece durante o embarque e sempre retira o primeiro item da fila prioritária antes de consultar a comum. Dentro de cada fila vale a ordem de chegada (FIFO).

A fila de `src/structures/queue.js` foi criada com funções, objetos e nós ligados. O objeto guarda `first`, `last` e `size`, e cada nó guarda `value` e `next`. Inserir ou retirar um item altera apenas os ponteiros nas extremidades. Assim, a remoção é O(1), enquanto `Array.shift()` é O(n) porque desloca os elementos restantes.

| Operação | Complexidade |
| --- | --- |
| `createQueue`, `enqueue`, `dequeue`, `peek` e `isEmpty` | O(1) |
| `toArray` | O(n) |

## Testes

```sh
npm test
```

Os testes usam `console.assert` e retornam código de saída diferente de zero em caso de falha. Eles cobrem ordem de chegada, fila vazia, tamanho, consulta sem remover, prioridade, validações de check-in e filas independentes por voo.

## Uso de IA

O ChatGPT auxiliou na implementação da fila ligada, das regras de check-in e embarque, da interface React, dos testes e desta documentação. O mock de 7 voos e 20 passageiros já fazia parte do repositório enviado.
