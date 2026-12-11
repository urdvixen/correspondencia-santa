import type { CartaRegistro } from "./santa";

const MAX_CARTAS_EN_MEMORIA = 100;

const globalForStore = globalThis as typeof globalThis & {
  __correspondenciaSantaCartas?: CartaRegistro[];
};

function obtenerLista(): CartaRegistro[] {
  if (!globalForStore.__correspondenciaSantaCartas) {
    globalForStore.__correspondenciaSantaCartas = [];
  }
  return globalForStore.__correspondenciaSantaCartas;
}

/**
 * Guarda una carta al inicio de la lista en memoria y mantiene un tope seguro.
 */
export function guardarCarta(registro: CartaRegistro): CartaRegistro {
  const lista = obtenerLista();
  lista.unshift(registro);
  if (lista.length > MAX_CARTAS_EN_MEMORIA) {
    lista.length = MAX_CARTAS_EN_MEMORIA;
  }
  return registro;
}

/**
 * Devuelve una copia de las cartas recientes ordenadas de la más nueva a la más antigua.
 */
export function obtenerCartasRecientes(): CartaRegistro[] {
  return [...obtenerLista()];
}
