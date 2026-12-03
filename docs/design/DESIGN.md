# ADA Airport — Design System e Especificação de Interface

Versão 1.0 · Responsável: Grazielle Lima (front-end) · Projeto DiverseDEV (Ada)

---

## 1. Visão do produto

**ADA Airport** é o painel operacional de um aeroporto: check-in, voos, assentos e bagagens
num só lugar. O nome homenageia a Ada, escola do programa DiverseDEV.

**Sensação desejada:** uma companhia aérea moderna — confiável como um sistema institucional,
acolhedora como um app de viagem.

**Princípios de design**
1. **Clareza operacional** — o status de cada voo e de cada ação é óbvio em um olhar.
2. **Hierarquia por cor** — azul-marinho estrutura; laranja só aparece onde há ação ou destaque.
   Se tudo é laranja, nada é laranja.
3. **Feedback sempre** — toda ação mostra resultado (sucesso ou erro) com a mensagem retornada pela lógica.
4. **Consistência** — mesmos componentes, mesmos espaçamentos, em todas as abas.

---

## 2. Design tokens

Implementar em `src/styles/tokens.css` como variáveis CSS em `:root`.

### 2.1 Cores — marca
| Token | Hex | Uso |
|---|---|---|
| `--color-navy-900` | `#0B1F4B` | Cabeçalho, barra de abas, títulos, texto sobre laranja |
| `--color-navy-700` | `#1A3A7A` | Hover em áreas navy, botão "Fazer login", gradientes |
| `--color-navy-100` | `#E8ECF6` | Fundo de pílula selecionada, hover leve |
| `--color-orange-500` | `#F26B21` | Botão primário, aba ativa, destaques, ícones de ação |
| `--color-orange-600` | `#D95A14` | Hover/pressed do botão primário |
| `--color-orange-100` | `#FDEBDD` | Fundo de destaque suave, assento preferencial |

### 2.2 Cores — neutras
| Token | Hex | Uso |
|---|---|---|
| `--color-bg` | `#F7F5F2` | Fundo da página |
| `--color-surface` | `#FFFFFF` | Cards, inputs, modais |
| `--color-surface-muted` | `#F1EFEB` | Barra utilitária, blocos internos (ex.: Origem/Destino) |
| `--color-border` | `#E4E1DC` | Bordas de cards e inputs |
| `--color-text` | `#1C1C1E` | Texto principal |
| `--color-text-muted` | `#6B6B70` | Texto secundário, rótulos, placeholders |

### 2.3 Cores — semânticas (status de voo e feedback)
Badges: fundo claro + texto escuro da mesma família (contraste AA).

| Status / uso | Texto | Fundo | Rótulo PT-BR |
|---|---|---|---|
| `on_time` / sucesso | `#1F7A45` | `#E3F4EA` | No horário |
| `delayed` / aviso | `#9A6212` | `#FDF1DC` | Atrasado |
| `boarding` | `#1A3A7A` | `#E8ECF6` | Embarcando |
| `departed` | `#55555A` | `#EDEDEF` | Partiu |
| `cancelled` / erro | `#B0302A` | `#FBE5E3` | Cancelado |

### 2.4 Regra de contraste (importante)
Texto **branco sobre laranja `#F26B21` não passa** no contraste AA.
Por isso o **botão primário usa texto navy `#0B1F4B` sobre laranja** (contraste ≈ 5:1).
Texto branco só sobre navy ou sobre fotos com camada escura.

### 2.5 Tipografia
Fontes via Google Fonts no `index.html`: **Poppins** (600, 700) para títulos e **Inter** (400, 500, 600) para o resto.

| Estilo | Fonte | Tamanho / altura de linha | Peso | Uso |
|---|---|---|---|---|
| Display | Poppins | 40 / 48px | 700 | Título do banner hero |
| H1 | Poppins | 32 / 40px | 700 | Título de página |
| H2 | Poppins | 24 / 32px | 600 | Título de card |
| H3 | Inter | 18 / 26px | 600 | Subtítulos, nome do passageiro |
| Body | Inter | 16 / 24px | 400 | Texto padrão |
| Body strong | Inter | 16 / 24px | 600 | Botões, valores importantes |
| Caption | Inter | 13 / 18px | 500 | Metadados (voo · documento) |
| Overline | Inter | 12 / 16px | 600, MAIÚSCULAS, letter-spacing 0.06em | Rótulos de campo |
| Mono | `ui-monospace`, Consolas | 15 / 22px | 600 | Códigos de voo e de assento (LA3045, 12C) |

### 2.6 Espaçamento (base 4px)
`--space-1: 4px` · `--space-2: 8px` · `--space-3: 12px` · `--space-4: 16px` ·
`--space-5: 24px` · `--space-6: 32px` · `--space-7: 48px` · `--space-8: 64px`

### 2.7 Raios, bordas e elevação
| Token | Valor | Uso |
|---|---|---|
| `--radius-sm` | 8px | Badges retangulares, assentos |
| `--radius-md` | 12px | Inputs, alertas |
| `--radius-lg` | 16px | Cards, imagens |
| `--radius-pill` | 999px | Botões, pílulas, badges de status |
| `--shadow-sm` | `0 1px 2px rgba(11,31,75,.06)` | Inputs, itens de lista |
| `--shadow-md` | `0 4px 16px rgba(11,31,75,.08)` | Cards |
| `--shadow-lg` | `0 12px 32px rgba(11,31,75,.14)` | Card de busca sobre o hero |

### 2.8 Movimento
- Transições: 150ms `ease-out` para cor, sombra e transform.
- Hover em cards e botões: `translateY(-1px)` + sombra um nível acima.
- Troca de aba: conteúdo com fade de 150ms.
- Respeitar `prefers-reduced-motion: reduce` (desligar transform e fade).

### 2.9 Iconografia
- Biblioteca **lucide-react** (pode instalar). Traço 2px, tamanhos 16/20/24px.
- Ícones sugeridos: `Plane`, `PlaneTakeoff`, `PlaneLanding`, `ArrowUpDown`, `Ticket`,
  `Armchair`, `Luggage`, `Bell`, `Search`, `Menu`, `User`, `Undo2`, `Check`, `Info`.
- Botão só com ícone sempre tem `aria-label`.

### 2.10 Layout e grid
- Conteúdo com largura máxima **1120px**, centralizado, padding lateral 24px (16px no mobile).
- Grid de 12 colunas, gap 24px.
- Breakpoints: **mobile < 768px**, **tablet 768–1023px**, **desktop ≥ 1024px**.

---

## 3. Componentes

Criar em `src/ui/` (componentes visuais reutilizáveis, sem lógica de negócio).
Para cada componente: estados **default, hover, focus-visible, active e disabled**.

### 3.1 Button
| Variante | Fundo | Texto | Borda | Uso |
|---|---|---|---|---|
| `primary` | orange-500 → hover orange-600 | navy-900, 16px/600 | — | Ação principal da tela (1 por card) |
| `secondary` | transparente → hover navy-100 | navy-900 | 1.5px navy-900 | Ações secundárias |
| `ghost` | transparente | navy-700, sublinhado no hover | — | Links de ação ("+ Adicionar cupom") |
| `icon` | transparente → hover rgba(255,255,255,.12) | ícone | — | Sino, lupa, menu |

- Altura 52px (primary/secondary), padding horizontal 24px, raio pill.
- Em formulários, o primary ocupa 100% da largura.
- Disabled: opacidade 0.45, `cursor: not-allowed`, sem hover.
- Focus-visible: `outline: 2px solid var(--color-orange-500); outline-offset: 2px`.
- Loading (opcional): spinner 16px no lugar do texto.

### 3.2 Input / Field
- Anatomia: rótulo Overline (acima) → campo → texto de ajuda ou erro (abaixo, Caption).
- Campo: altura 56px, raio md, borda 1px border, fundo surface, padding 16px, ícone opcional à esquerda.
- Focus: borda 2px orange-500 + sombra `0 0 0 4px rgba(242,107,33,.15)`.
- Erro: borda e mensagem em vermelho do status `cancelled`.
- Select com o mesmo visual, seta `ChevronDown` à direita.

### 3.3 Card
- Fundo surface, borda 1px border, raio lg, sombra md, padding 24px (16px no mobile).
- Cabeçalho do card: H2 + ação opcional à direita.

### 3.4 Pill (chip de seleção)
- Altura 44px, raio pill, borda 1.5px border, texto 16px/600.
- Selecionada: fundo navy-100, borda navy-700, texto navy-700, ícone `Check` à esquerda.

### 3.5 StatusBadge
- Pill com altura 28px, padding 0 12px, Caption 600, cores da tabela 2.3, ponto de 6px antes do texto.

### 3.6 Alert (feedback de ação)
- Raio md, padding 12px 16px, ícone à esquerda, texto Body.
- Variantes success / error / info com as cores semânticas.
- Mostra **exatamente a `message` retornada pelas funções da lógica**.
- `role="status"` (sucesso/info) ou `role="alert"` (erro). Some sozinho após 5s ou ao fechar.

### 3.7 EmptyState
- Ícone 32px em text-muted, título H3, frase curta em Body muted. Ex.: fila vazia, nenhuma rota.

### 3.8 Tabs (barra de abas)
- Fundo navy-900, altura 72px, itens com ícone 20px + texto 16px/500 branco a 80%.
- Aba ativa: fundo surface, texto navy-900 600, **barra inferior laranja de 4px**
  (como em `referencias/ref-abas-azul.png`).
- Hover: fundo rgba(255,255,255,.08).
- Semântica: `role="tablist"`, `role="tab"`, `aria-selected`, navegação por setas do teclado.
- Mobile: rolagem horizontal, sem quebra de linha.

---

## 4. Estrutura global da página

```
┌──────────────────────────────────────────────────────────────┐
│ Barra utilitária (32px)  Acessibilidade · Contraste ◐ · PT-BR ▾ · R$   │
├──────────────────────────────────────────────────────────────┤
│ Cabeçalho (72px, navy)   ✈ ADA Airport        🔔  🔍  (Fazer login)  ☰ │
├──────────────────────────────────────────────────────────────┤
│ Abas (72px, navy)  [✈ Painel de voos] [🎫 Check-in] [💺 Assentos] [🧳 Bagagens] │
├──────────────────────────────────────────────────────────────┤
│ Hero (280px desktop / 200px mobile) — foto + camada navy + título │
│        ┌──── card principal sobe 64px sobre o hero ────┐          │
│        └───────────────────────────────────────────────┘          │
│ Conteúdo da aba (cards, máx. 1120px)                              │
├──────────────────────────────────────────────────────────────┤
│ Rodapé simples: "ADA Airport · Projeto DiverseDEV" · créditos Pexels │
└──────────────────────────────────────────────────────────────┘
```

- **Barra utilitária:** fundo surface-muted, Caption em text-muted, itens separados por divisores de 1px. Decorativa.
- **Logo:** ícone `Plane` laranja 24px + "ADA" (Poppins 700, laranja) + "Airport" (Poppins 600, branco), 22px.
- **Cabeçalho:** sino e lupa como botões `icon` (decorativos), botão pill "Fazer login"
  (fundo navy-700, texto branco, ícone `User`) e menu ☰. No mobile, esconder sino, lupa e "Fazer login".
- **Hero:** imagem com `object-fit: cover`, camada `linear-gradient(180deg, rgba(11,31,75,.35), rgba(11,31,75,.75))`,
  título Display branco + subtítulo Body branco a 85%.
- **Ordem das abas:** Painel de voos (aba inicial), Check-in, Assentos, Bagagens.

### Elementos decorativos
Barra utilitária, sino, lupa, "Fazer login", menu, pílulas "Ida e volta / Somente ida",
"+ Adicionar cupom", "+ Adicionar Stopover" e cards promocionais **não executam lógica**.
Devem parecer reais, ter hover normal, não gerar erro no console e, ao clicar,
podem não fazer nada (ou mostrar um Alert info "Em breve").

---

## 5. Telas

### 5.1 Painel de voos (aba inicial)
**Hero:** `/images/hero-wing.jpg` com `object-position: center 70%`.
Título: "Bem-vindo ao ADA Airport" · Subtítulo: "Acompanhe voos, rotas e embarques em tempo real."

**Card de busca de rotas** (sobre o hero, sombra lg, inspirado em `referencias/ref-busca-laranja.png`):
1. Título H2 "Para onde você quer ir?"
2. Pílulas "Ida e volta" (selecionada) · "Somente ida" — decorativas.
3. Bloco Origem/Destino em fundo surface-muted, raio lg:
   - Linha "Origem" com ícone `PlaneTakeoff` e select das cidades existentes nos voos.
   - Divisor de 1px.
   - Linha "Destino" com ícone `PlaneLanding`.
   - **Botão circular 48px com `ArrowUpDown`** sobre o divisor, à direita: inverte origem e destino (funcional).
4. Botão primary "Buscar rotas" → chama `findRoutes`.
5. Links ghost "+ Adicionar cupom" e "+ Adicionar Stopover" com ícone `Info` — decorativos.

**Resultado da busca:**
- Título H3 "N rotas encontradas de SLZ para LIM".
- Cada rota é um card horizontal: badge "Direto" ou "1 conexão / 2 conexões" →
  linha do tempo dos trechos (código mono, origem → destino, horário) ligados por uma linha tracejada com ícone `Plane`.
- Nenhuma rota: EmptyState "Nenhuma rota disponível para este trecho".

**Lista de voos (card "Painel de voos"):**
- Filtros no topo: select de status (Todos + os 5 status) e select de ordenação (horário crescente/decrescente).
- Desktop: tabela com colunas **Voo** (mono) · **Rota** · **Partida** · **Portão** · **Status** (badge) · **Ação**.
- Ação: select "Alterar status" → chama `updateFlightStatus` e exibe o Alert com a `message`.
- Voos `departed` ou `cancelled`: select desabilitado.
- Mobile: cada voo vira um card empilhado com as mesmas informações.

**Card promocional** (decorativo): `/images/destino-rio.jpg` com foco central, overlay navy,
texto "Destinos em destaque" (Overline laranja) + "Rio de Janeiro" (H2 branco) + botão secondary branco "Ver voos".

### 5.2 Check-in
**Hero:** `/images/checkin.jpg`. Título: "Check-in e embarque" · Subtítulo: "Faça o check-in e acompanhe a fila de embarque."

**Reaproveitar os componentes existentes** em `src/features/checkin/`
(CheckInPage, CheckInForm, PassengerCard, BoardingQueueList, CallNextButton),
apenas trocando o estilo para os componentes de `src/ui/` e os tokens.

- Layout em duas colunas no desktop (formulário à esquerda, fila à direita), uma coluna no mobile.
- Campo "NOME OU DOCUMENTO" no padrão Input (inspirado em `referencias/ref-checkin.png`).
- PassengerCard: nome H3, metadados Caption (voo · documento mono), StatusBadge "Check-in feito" quando aplicável.
- **"Fazer check-in" desabilitado quando o passageiro já fez check-in.**
- Fila: lista numerada; passageiros prioritários com badge laranja "Prioridade".
- "Chamar próximo" (primary) desabilitado quando a fila está vazia ou o voo não está `boarding`,
  com texto de ajuda explicando o motivo.

### 5.3 Assentos
**Hero:** sem foto — faixa navy de 160px com título "Escolha seu assento".

- Seleção de voo e de passageiro (somente passageiros com check-in feito).
- **Mapa do avião** dentro de um card com formato de fuselagem (topo arredondado):
  - Letras das colunas no topo (A B C · D E F), número da fileira em cada linha.
  - **Corredor** de 32px entre C e D.
  - Assento 40×40px, raio sm, Mono 13px.
  - Estados: **livre** (surface, borda border) · **ocupado** (surface-muted, ícone `X`, desabilitado) ·
    **preferencial 1–3** (fundo orange-100, borda orange-500) · **selecionado** (orange-500, texto navy) ·
    **hover** (borda navy-700).
- Painel lateral (abaixo no mobile): legenda, "Seu assento: 12C", "Livres: 98", botões "Confirmar" e "Liberar assento".
- Mensagens da lógica exibidas no Alert.

### 5.4 Bagagens
**Hero:** faixa navy com título "Bagagens" (sem foto).

- Card "Despachar bagagem": passageiro (select), peso em kg (input numérico), botão primary "Despachar".
  Texto de ajuda: "Até 2 malas de 23 kg por passageiro."
- Card "Porão do voo": **visual de pilha** — malas empilhadas verticalmente, a do topo destacada
  com badge "Próxima a sair"; cada mala mostra etiqueta (mono), passageiro e peso.
  Botões "Descarregar" (secondary) e "Desfazer último" (ghost com ícone `Undo2`).
- Totais: "Malas no porão: 6 · Peso total: 112 kg".
- Card promocional decorativo: `/images/viagem-grupo.jpg` com "Viaje em grupo com a ADA Airport".

---

## 6. Estado da aplicação (integração)
- **Um estado compartilhado no `App`** (voos e passageiros), passado às abas por props ou Context.
- Mudar o status de um voo no Painel **deve refletir** em Check-in, Assentos e Bagagens.
- As funções da lógica alteram objetos diretamente (mutação). Após cada chamada,
  atualizar o estado com uma **nova referência** (ex.: `setFlightMap(new Map(flightMap))`)
  para o React re-renderizar.

---

## 7. Conteúdo e microcopy
- Português do Brasil, frases curtas, voz ativa, tom cordial e direto.
- Botões com verbo: "Buscar rotas", "Fazer check-in", "Chamar próximo", "Despachar", "Desfazer último".
- Códigos sempre em fonte mono: LA3045, 12C, BAG-0001.
- Horários no formato 24h: "08:30". Cidades por sigla + nome quando houver espaço: "SLZ · São Luís".

---

## 8. Acessibilidade (WCAG 2.1 AA)
- Contraste mínimo 4.5:1 para texto (por isso texto navy no botão laranja).
- Foco visível em todo elemento interativo; ordem de tabulação lógica.
- `alt` descritivo em todas as fotos; ícones decorativos com `aria-hidden="true"`.
- Feedback com `role="status"` / `role="alert"`.
- Mapa de assentos navegável por teclado, cada assento com `aria-label` ("Assento 12C, livre").

---

## 9. Organização do código
```
src/
  styles/   tokens.css · global.css
  ui/       Button · Input · Select · Card · Pill · StatusBadge · Alert · EmptyState · Tabs
  layout/   UtilityBar · Header · Hero · Footer
  pages/    FlightsPage · CheckInPage (reaproveita features/checkin) · SeatsPage · BaggagePage
  App.jsx   estado compartilhado + abas
```

---

## 10. Critérios de pronto (cada etapa)
- [ ] Visual fiel a este documento em desktop (1280px) e mobile (375px).
- [ ] Sem erros nem warnings no console do navegador.
- [ ] Todos os testes em `tests/` continuam passando.
- [ ] Nenhuma alteração em `src/features/*/index.js` nem `src/structures/`.
- [ ] Navegação completa só com teclado.
- [ ] Elementos decorativos não quebram nada.

## Créditos
Imagens: Pexels (licença livre). Prints em `docs/design/referencias/` usados apenas como referência de estilo (fora do repositório).
