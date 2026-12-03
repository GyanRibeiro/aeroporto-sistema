// Nomes das cidades dos voos do mock, por sigla (DESIGN.md 7: "SLZ · São Luís").
export const CITY_NAMES = {
  SLZ: 'São Luís',
  BSB: 'Brasília',
  GRU: 'São Paulo',
  LIM: 'Lima',
  FOR: 'Fortaleza',
  REC: 'Recife',
};

// Entrada: sigla da cidade. Saída: nome da cidade ou a própria sigla, se não houver nome.
export function getCityName(code) {
  return CITY_NAMES[code] ?? code;
}

// Entrada: sigla da cidade. Saída: texto "SLZ · São Luís" (ou só a sigla, sem nome conhecido).
export function formatCity(code) {
  return CITY_NAMES[code] ? `${code} · ${CITY_NAMES[code]}` : code;
}
