# ADA Airport 

O **ADA Airport** é uma aplicação que simula a operação de um voo, desde o check-in dos passageiros até o desembarque das bagagens.

A solução utiliza React e Vite na interface, com regras de negócio implementadas em JavaScript. O projeto aplica conceitos de estruturas de dados, complexidade algorítmica e recursividade em quatro funcionalidades, desenvolvidas de forma modular para integração.

## Sumário

1. [Arquitetura](#1-arquitetura)
2. [Funcionalidades](#2-funcionalidades)
3. [Estruturas de dados](#3-estruturas-de-dados)
4. [Como configurar](#4-como-configurar)
5. [Como executar](#5-como-executar)
6. [Estrutura do repositório](#6-estrutura-do-repositório)
7. [Uso de IA](#7-uso-de-ia)

## 1. Arquitetura

A aplicação é organizada em módulos, com separação entre interface, regras de negócio, estruturas de dados e dados compartilhados.

A interface React é responsável pela apresentação dos dados e interação com o usuário, enquanto a lógica é implementada em JavaScript, independentemente dos componentes visuais.

Os dados simulados são centralizados em `src/data/mockData.js` e mantidos em memória durante a sessão, sem dependência de APIs ou bancos de dados externos.

### Tecnologias principais

| Tecnologia | Finalidade |
|---|---|
| JavaScript | Estruturas de dados, algoritmos e regras de negócio. |
| React | Interface e componentes da aplicação. |
| Vite | Ambiente de desenvolvimento e build. |
| Node.js | Execução dos testes e suporte ao ambiente de desenvolvimento. |
| npm | Gerenciamento de dependências e scripts. |
| console.assert | Testes das estruturas de dados e regras de negócio. |
| GitHub | Versionamento e desenvolvimento colaborativo. |

### Modelo de dados

O modelo de dados compartilhado contempla quatro entidades principais:

| Entidade | Finalidade |
|---|---|
| Passenger | Informações dos passageiros. |
| Flight | Informações operacionais dos voos. |
| Seat | Representação dos assentos da aeronave. |
| Baggage | Informações das bagagens despachadas. |

A base de dados simulada contém sete voos, incluindo conexões entre cidades, e vinte passageiros. Os assentos são gerados dinamicamente a partir da configuração de cada voo, e a coleção de bagagens é inicializada vazia.

## 2. Funcionalidades

### Check-in e fila de embarque

Gerencia o check-in dos passageiros e a fila de embarque, respeitando a prioridade de atendimento e a ordem de chegada. Utiliza uma fila implementada do zero, com funções e objetos, sem classes.

Cada voo possui uma fila prioritária e uma fila comum, e a chamada de passageiros é permitida apenas durante o embarque.

### Painel de voos

Permite consultar voos por código, atualizar status, aplicar filtros e ordenar por horário de partida. A busca de rotas utiliza recursividade para identificar trajetos com até duas conexões, evitando cidades repetidas e desconsiderando voos cancelados ou que já partiram.

### Seleção de assentos

Gerencia a construção do mapa da aeronave, a atribuição, a troca e a liberação de assentos, considerando disponibilidade, prioridade e situação do check-in.

Utiliza um `Set` para controlar os assentos ocupados por voo e um array bidimensional para representar as fileiras e colunas da aeronave.

### Controle de bagagens

Simula o despacho e descarregamento de bagagens, com controle de peso, quantidade e etiquetas únicas. Utiliza pilhas para representar o porão de cada voo e o histórico de ações, permitindo desfazer o último despacho.

Cada passageiro pode despachar até duas malas, com limite de 23 kg por mala. O despacho exige check-in prévio, e o descarregamento é realizado na ordem inversa à de inserção.

## 3. Estruturas de dados

| Estrutura | Aplicação | Justificativa |
|---|---|---|
| Fila (FIFO) | Embarque | Preserva a ordem de chegada dentro de cada nível de prioridade. |
| Pilha (LIFO) | Bagagens e histórico | Permite remover o último elemento inserido e desfazer operações. |
| Map | Painel de voos | Permite consultar voos pelo código sem percorrer toda a coleção. |
| Set | Assentos ocupados e busca de rotas | Garante a unicidade dos identificadores armazenados e evita ciclos na busca. |
| Array bidimensional | Mapa de assentos | Representa as fileiras e colunas da aeronave. |

### Complexidade algorítmica

| Operação | Complexidade prevista |
|---|---|
| Inserção e remoção na fila | O(1) |
| Inserção e remoção na pilha | O(1) |
| Consulta de voo com Map | O(1), em média |
| Consulta de assento com Set | O(1), em média |
| Ordenação de voos | O(n log n) |
| Construção do mapa de assentos | O(r × s) |

A fila e a pilha são implementadas do zero, utilizando funções, objetos e nós ligados, sem classes. Essa abordagem permite a inserção e remoção de elementos em tempo constante.

A fila mantém referências para o primeiro e o último elemento, evitando o custo de deslocamento dos elementos de um array. A pilha mantém uma referência para o elemento do topo.

### Recursividade

A função `findRoutes()` explora trajetos entre duas cidades, utilizando um conjunto de cidades visitadas para evitar ciclos.

A busca desconsidera voos cancelados ou que já partiram, sendo limitada a três trechos. A exploração é encerrada ao alcançar o destino ou atingir o limite de conexões.

## 4. Como configurar

### Pré-requisitos

- Node.js 20.19+ na linha 20 ou 22.12+ na linha 22.
- npm.

### Instalação e configuração do ambiente

Na raiz do repositório, execute:

```bash
npm ci
```

O comando instala as dependências conforme as versões registradas no arquivo `package-lock.json`.

Não é necessário configurar credenciais, APIs ou bancos de dados externos.

## 5. Como executar

### Aplicação

Na raiz do projeto:

```bash
npm run dev
```

Acesse o endereço disponibilizado pelo Vite no terminal.

### Testes

Os testes utilizam `console.assert` para validar as estruturas de dados e regras de negócio, contemplando:

- Ordem de inserção e remoção dos elementos da fila e da pilha.
- Operações sobre estruturas vazias.
- Atualização da quantidade de elementos.
- Consulta de elementos sem remoção.
- Validações de check-in e prioridade de embarque.
- Consulta, atualização e filtragem de voos.
- Busca recursiva de rotas.
- Atribuição, troca e disponibilidade de assentos.
- Validação de peso e quantidade de bagagens.
- Descarregamento de bagagens e reversão de despachos.

Os arquivos de teste estão centralizados no diretório `tests/`.

Para executar os testes de fila e check-in:

```bash
npm test
```

Para executar os demais testes:

```bash
node tests/flights.test.js
node tests/seats.test.js
node tests/stack.test.js
node tests/baggage.test.js
```

### Build

Para gerar a versão de produção:

```bash
npm run build
```

Para visualizar o build localmente:

```bash
npm run preview
```

## 6. Estrutura do repositório

```text
aeroporto-sistema/
│
├── src/
│   ├── data/
│   │   └── mockData.js             # Dados simulados
│   │
│   ├── structures/
│   │   ├── queue.js                # Implementação da fila
│   │   └── stack.js                # Implementação da pilha
│   │
│   ├── helpers/
│   │   ├── passengers.js           # Funções auxiliares de passageiros
│   │   ├── flights.js              # Funções auxiliares de voos
│   │   └── format.js               # Funções de formatação
│   │
│   ├── features/
│   │   ├── checkin/                # Check-in e embarque
│   │   │   ├── index.js            # Regras de negócio
│   │   │   ├── CheckInPage.jsx      # Página de check-in
│   │   │   ├── CheckInForm.jsx      # Formulário de check-in
│   │   │   ├── BoardingQueueList.jsx
│   │   │   ├── CallNextButton.jsx
│   │   │   └── PassengerCard.jsx
│   │   │
│   │   ├── flights/
│   │   │   └── index.js            # Voos e busca recursiva
│   │   │
│   │   ├── seats/
│   │   │   └── index.js            # Controle de assentos
│   │   │
│   │   └── baggage/
│   │       └── index.js            # Controle de bagagens e histórico
│   │
│   ├── App.jsx                     # Interface principal
│   ├── main.jsx                    # Inicialização da aplicação
│   └── styles.css                  # Estilização da interface
│
├── tests/
│   ├── queue.test.js               # Testes da fila
│   ├── checkin.test.js             # Testes de check-in
│   ├── flights.test.js             # Testes de voos
│   ├── seats.test.js               # Testes de assentos
│   ├── stack.test.js               # Testes da pilha
│   └── baggage.test.js             # Testes de bagagens
│
├── demo.js                         # Script de demonstração
├── index.html                      # Entrada HTML da aplicação
├── package.json                    # Dependências e scripts
├── package-lock.json               # Versões das dependências
├── vite.config.mjs                 # Configuração do Vite
├── .gitignore                      # Arquivos ignorados pelo Git
└── README.md                       # Documentação do projeto
```

## 7. Uso de IA

Ferramentas de inteligência artificial, como ChatGPT, Claude Code e Codex, foram utilizadas como apoio durante o desenvolvimento do projeto nas seguintes frentes:

- **Estruturação e revisão de código:** auxílio na implementação das estruturas de dados, regras de negócio e componentes da interface React.
- **Testes:** apoio na elaboração de casos de teste automatizados com `console.assert`.
- **Documentação e estudo:** apoio na compreensão da base de código, organização e revisão técnica deste `README.md`.

As decisões de arquitetura, implementação e validação das regras de negócio são de responsabilidade da equipe, que utiliza as ferramentas de inteligência artificial como apoio ao desenvolvimento e à revisão técnica da solução.
