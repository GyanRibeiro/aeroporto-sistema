// Dados simulados do sistema de aeroporto
// 7 voos com conexões entre cidades e 20 passageiros

const flights = [
  {
    code: "LA3045",
    origin: "SLZ",
    destination: "BSB",
    departureTime: "2026-12-05T08:30",
    gate: "3",
    status: "on_time",
    rows: 20,
    seatsPerRow: 6,
  },
  {
    code: "LA2001",
    origin: "BSB",
    destination: "GRU",
    departureTime: "2026-12-05T11:00",
    gate: "5",
    status: "boarding",
    rows: 25,
    seatsPerRow: 6,
  },
  {
    code: "LA5010",
    origin: "GRU",
    destination: "LIM",
    departureTime: "2026-12-05T14:30",
    gate: "8",
    status: "delayed",
    rows: 30,
    seatsPerRow: 6,
  },
  {
    code: "LA3080",
    origin: "SLZ",
    destination: "GRU",
    departureTime: "2026-12-05T09:15",
    gate: "2",
    status: "on_time",
    rows: 20,
    seatsPerRow: 6,
  },
  {
    code: "LA4030",
    origin: "BSB",
    destination: "LIM",
    departureTime: "2026-12-05T13:00",
    gate: "7",
    status: "on_time",
    rows: 22,
    seatsPerRow: 6,
  },
  {
    code: "LA9001",
    origin: "GRU",
    destination: "FOR",
    departureTime: "2026-12-05T07:00",
    gate: "1",
    status: "departed",
    rows: 18,
    seatsPerRow: 6,
  },
  {
    code: "LA1100",
    origin: "FOR",
    destination: "REC",
    departureTime: "2026-12-05T10:00",
    gate: "4",
    status: "cancelled",
    rows: 15,
    seatsPerRow: 6,
  },
];

// Conexões possíveis para a busca recursiva (F2):
// SLZ → BSB (direto)
// SLZ → GRU (direto)
// SLZ → BSB → GRU (1 conexão)
// SLZ → BSB → LIM (1 conexão)
// SLZ → GRU → LIM (1 conexão)
// SLZ → BSB → GRU → LIM (2 conexões — limite máximo)

const passengers = [
  { id: "P001", name: "Ana Souza",        document: "111.222.333-01", flightCode: "LA3045", priority: "none",     seat: null, checkedIn: false },
  { id: "P002", name: "Carlos Lima",      document: "111.222.333-02", flightCode: "LA3045", priority: "elderly",  seat: null, checkedIn: false },
  { id: "P003", name: "Maria Oliveira",   document: "111.222.333-03", flightCode: "LA3045", priority: "pregnant", seat: null, checkedIn: false },
  { id: "P004", name: "João Santos",      document: "111.222.333-04", flightCode: "LA3045", priority: "none",     seat: null, checkedIn: false },
  { id: "P005", name: "Fernanda Costa",   document: "111.222.333-05", flightCode: "LA3045", priority: "disabled", seat: null, checkedIn: false },
  { id: "P006", name: "Ricardo Pereira",  document: "111.222.333-06", flightCode: "LA2001", priority: "none",     seat: null, checkedIn: false },
  { id: "P007", name: "Beatriz Alves",    document: "111.222.333-07", flightCode: "LA2001", priority: "elderly",  seat: null, checkedIn: false },
  { id: "P008", name: "Lucas Martins",    document: "111.222.333-08", flightCode: "LA2001", priority: "none",     seat: null, checkedIn: false },
  { id: "P009", name: "Camila Rocha",     document: "111.222.333-09", flightCode: "LA2001", priority: "none",     seat: null, checkedIn: false },
  { id: "P010", name: "Pedro Ferreira",   document: "111.222.333-10", flightCode: "LA5010", priority: "none",     seat: null, checkedIn: false },
  { id: "P011", name: "Larissa Nunes",    document: "111.222.333-11", flightCode: "LA5010", priority: "pregnant", seat: null, checkedIn: false },
  { id: "P012", name: "Gabriel Mendes",   document: "111.222.333-12", flightCode: "LA5010", priority: "none",     seat: null, checkedIn: false },
  { id: "P013", name: "Julia Castro",     document: "111.222.333-13", flightCode: "LA3080", priority: "none",     seat: null, checkedIn: false },
  { id: "P014", name: "Rafael Carvalho",  document: "111.222.333-14", flightCode: "LA3080", priority: "disabled", seat: null, checkedIn: false },
  { id: "P015", name: "Isabela Dias",     document: "111.222.333-15", flightCode: "LA3080", priority: "none",     seat: null, checkedIn: false },
  { id: "P016", name: "Thiago Barbosa",   document: "111.222.333-16", flightCode: "LA4030", priority: "none",     seat: null, checkedIn: false },
  { id: "P017", name: "Leticia Araujo",   document: "111.222.333-17", flightCode: "LA4030", priority: "elderly",  seat: null, checkedIn: false },
  { id: "P018", name: "Bruno Cardoso",    document: "111.222.333-18", flightCode: "LA4030", priority: "none",     seat: null, checkedIn: false },
  { id: "P019", name: "Mariana Teixeira", document: "111.222.333-19", flightCode: "LA9001", priority: "none",     seat: null, checkedIn: false },
  { id: "P020", name: "Diego Monteiro",   document: "111.222.333-20", flightCode: "LA9001", priority: "none",     seat: null, checkedIn: false },
];

const baggage = [];

module.exports = { flights, passengers, baggage };
