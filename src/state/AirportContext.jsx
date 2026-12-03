/*
 * AirportContext — estado compartilhado entre as abas (DESIGN.md 6).
 * As funções da lógica alteram os objetos do mockData diretamente (mutação). Depois de
 * cada chamada que altera dados, chame refresh(): ele cria um novo Map e um novo array
 * de passageiros (com os MESMOS objetos), para o React re-renderizar todas as abas.
 * Regras: nunca clonar os objetos de voo/passageiro; nunca chamar a lógica dentro de setState.
 *
 * AirportProvider — props: children.
 * useAirport() — retorna { flightMap, flights, passengers, baggage, refresh }.
 */
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import mockData from '../data/mockData.js';
import flightsFeature from '../features/flights/index.js';

const { buildFlightMap } = flightsFeature;
const AirportContext = createContext(null);

export function AirportProvider({ children }) {
  const [flightMap, setFlightMap] = useState(() => buildFlightMap(mockData.flights));

  // Entrada: nenhuma. Saída: nenhuma. Nova referência para o React perceber as mutações.
  const refresh = useCallback(() => {
    setFlightMap((current) => new Map(current));
  }, []);

  const value = useMemo(
    () => ({
      flightMap,
      flights: Array.from(flightMap.values()),
      passengers: [...mockData.passengers],
      baggage: [...mockData.baggage],
      refresh,
    }),
    [flightMap, refresh],
  );

  return <AirportContext.Provider value={value}>{children}</AirportContext.Provider>;
}

// Entrada: nenhuma. Saída: o estado compartilhado. Só funciona dentro do AirportProvider.
export function useAirport() {
  const context = useContext(AirportContext);
  if (!context) {
    throw new Error('useAirport precisa estar dentro de AirportProvider.');
  }
  return context;
}
