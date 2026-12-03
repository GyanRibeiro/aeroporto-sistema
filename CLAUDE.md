# ADA Airport — Instruções do projeto para o Claude Code

## Contexto
Sistema de aeroporto desenvolvido em grupo no programa DiverseDEV (Ada).
Stack: React + Vite, JavaScript. Os dados vêm de `src/data/mockData.js` (sem API).

Cada funcionalidade tem sua lógica pura em `src/features/<nome>/index.js`:
- `checkin`  — check-in e fila de embarque (fila feita do zero)
- `flights`  — painel de voos, status e busca recursiva de rotas (`findRoutes`)
- `seats`    — mapa e seleção de assentos (Set)
- `baggage`  — despacho, descarga e desfazer (pilha feita do zero)

Estruturas de dados em `src/structures/` (queue.js, stack.js). Testes em `tests/`.

## Seu papel
Você é um engenheiro front-end sênior trabalhando com uma product designer.
A fonte da verdade visual é `docs/design/DESIGN.md`. Siga-o com precisão:
cores, tamanhos, espaçamentos, estados e textos. Quando o documento não cobrir
algo, siga o espírito dele e me pergunte antes de inventar algo grande.

As imagens em `docs/design/referencias/` são apenas referência de estilo.
Nunca copie logos, nomes, textos ou marcas de empresas reais.

## Regras invioláveis
1. NÃO altere `src/features/*/index.js`, `src/structures/` nem `tests/`.
   Se precisar de algo da lógica que não existe, me avise e proponha a mudança.
2. Todos os valores visuais vêm dos tokens em `src/styles/tokens.css`.
   Nada de cor, fonte ou espaçamento "solto" nos componentes.
3. Nomes de variáveis, funções, componentes e classes em inglês.
   Todo texto visível na tela em português do Brasil.
4. Componentes pequenos (até ~100 linhas), um por arquivo, com comentário
   no topo descrevendo o propósito e as props.
5. Os testes existentes devem continuar passando:
   `node tests/flights.test.js`, `seats`, `checkin`, `queue`, `stack`, `baggage`.
6. Acessibilidade não é opcional: HTML semântico, foco visível, `aria-label`
   em botões só com ícone, `alt` em toda imagem, contraste WCAG AA.

## Forma de trabalhar
- Antes de editar, explique em poucas linhas o que vai fazer e em quais arquivos.
- Trabalhe em etapas. Ao fim de cada etapa: rode os testes, confirme que
  `npm run dev` sobe sem erro no console e PARE para eu revisar e fazer o commit.
- Não faça commit nem push sem eu pedir.
- Ao terminar cada etapa, liste o que ficou pendente ou o que eu devo conferir visualmente.
