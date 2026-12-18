export const MAX_CARTA_LENGTH = 500;
export const MAX_NOMBRE_LENGTH = 80;
export const MAX_CIUDAD_LENGTH = 80;

export const RAREZAS_CARTA = [
  "Comun",
  "Rara",
  "Súper",
  "Ultra",
  "Secreta",
] as const;

export type RarezaCarta = (typeof RAREZAS_CARTA)[number];

export function asignarRarezaAleatoria(): RarezaCarta {
  const indice = Math.floor(Math.random() * RAREZAS_CARTA.length);
  return RAREZAS_CARTA[indice];
}

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaRegistro {
  id: string;
  nombre: string;
  ciudad: string;
  carta?: string;
  respuesta: string;
  rareza?: RarezaCarta;
  createdAt: string;
}

export interface CartaReciente {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  rareza?: RarezaCarta;
  createdAt: string;
}

type PlantillaSanta = (datos: {
  nombre: string;
  ciudad: string;
  extracto: string;
}) => string;

const PLANTILLAS_SANTA: PlantillaSanta[] = [
  ({ nombre, ciudad, extracto }) =>
    `Querido/a ${nombre},\n\n` +
    `¡Jo, jo, jo! Muchas gracias por tu hermosa carta desde ${ciudad}. Los elfos del taller la recibieron junto a la chimenea y nos llenó de alegría leer tus palabras ("${extracto}").\n\n` +
    `Mientras terminamos de revisar los últimos detalles, Rodolfo ya ilumina el camino nevado y el trineo está casi listo para emprender el vuelo hacia ${ciudad}. Sigue conservando ese gran corazón.\n\n` +
    `Con todo mi cariño navideño,`,

  ({ nombre, ciudad, extracto }) =>
    `Estimado/a ${nombre} de ${ciudad},\n\n` +
    `Agradezco de todo corazón que me hayas escrito esta carta. Cuando compartí tu mensaje ("${extracto}") en el taller, los elfos sonrieron entre lazos rojos y cascabeles.\n\n` +
    `Esta noche daremos una vuelta de prueba en el trineo junto a Rodolfo para asegurarnos de que la ruta hacia ${ciudad} esté despejada y llena de magia.\n\n` +
    `Un abrazo cálido desde el Polo Norte,`,

  ({ nombre, ciudad, extracto }) =>
    `¡Hola, ${nombre}!\n\n` +
    `Tu carta llegó volando hasta mi escritorio en el Polo Norte y te agradezco muchísimo el cariño que pusiste en cada línea ("${extracto}"). Me alegra saber que la ilusión navideña brilla con tanta fuerza en ${ciudad}.\n\n` +
    `Los elfos ya guardaron tu carta en nuestro cofre dorado de recuerdos, y Rodolfo practica sus saltos junto al trineo para la gran noche.\n\n` +
    `Con los mejores deseos,`,

  ({ nombre, ciudad, extracto }) =>
    `Querido/a ${nombre},\n\n` +
    `Muchas gracias por tomarte el tiempo de enviarme tu carta desde ${ciudad}. Tus palabras ("${extracto}") nos recordaron por qué esta época del año es tan especial.\n\n` +
    `En el establo, Rodolfo presume su nariz brillante frente al trineo recién pulido, mientras los elfos preparan una taza de chocolate caliente para celebrar cada carta que llega.\n\n` +
    `¡Felices fiestas hasta ${ciudad}!`,

  ({ nombre, ciudad, extracto }) =>
    `Mi querido/a amigo/a ${nombre},\n\n` +
    `¡Qué emoción recibir noticias tuyas desde ${ciudad}! Gracias por compartir tus deseos conmigo ("${extracto}"). Leí tu carta en voz alta y hasta los elfos más ocupados hicieron una pausa para aplaudir.\n\n` +
    `Ya marqué ${ciudad} en nuestro mapa estelar del trineo; con Rodolfo guiándonos en la delantera, ningún techo ni chimenea nos quedará lejos.\n\n` +
    `Con afecto y magia,`,

  ({ nombre, ciudad, extracto }) =>
    `¡Saludos hasta ${ciudad}, ${nombre}!\n\n` +
    `Agradezco mucho tu carta tan sincera ("${extracto}"). Aquí en el Polo Norte la nieve cae suave y los elfos trabajan con música de villancicos mientras organizan cada envío.\n\n` +
    `El trineo ya huele a pino y canela, y Rodolfo está impaciente por surcar el cielo rumbo a ${ciudad}. Te deseo una Navidad llena de paz, luz y alegría.\n\n` +
    `Siempre tu amigo,`,
];

let ultimoIndicePlantilla = -1;

function crearExtractoCarta(carta: string): string {
  const limpio = carta.replace(/\s+/g, " ").trim();
  if (limpio.length <= 75) {
    return limpio;
  }
  return `${limpio.slice(0, 72).trimEnd()}...`;
}

function elegirIndicePlantilla(): number {
  if (PLANTILLAS_SANTA.length <= 1) return 0;

  let indice = Math.floor(Math.random() * PLANTILLAS_SANTA.length);
  if (indice === ultimoIndicePlantilla) {
    indice = (indice + 1 + Math.floor(Math.random() * (PLANTILLAS_SANTA.length - 1))) % PLANTILLAS_SANTA.length;
  }
  ultimoIndicePlantilla = indice;
  return indice;
}

/**
 * Genera una respuesta cálida y festiva de Santa en español a partir de la carta.
 *
 * Punto único de integración: en el futuro se puede reemplazar el cuerpo de esta
 * función por una llamada a un modelo de IA (p. ej. Gemini / Vertex AI)
 * manteniendo exactamente la misma firma y contrato.
 */
export async function generarRespuesta({
  nombre,
  ciudad,
  carta,
}: CartaInput): Promise<string> {
  const nombreLimpio = nombre.trim();
  const ciudadLimpia = ciudad.trim();
  const extracto = crearExtractoCarta(carta);
  const indice = elegirIndicePlantilla();

  return PLANTILLAS_SANTA[indice]({
    nombre: nombreLimpio,
    ciudad: ciudadLimpia,
    extracto,
  });
}
