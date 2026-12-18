import { FieldValue, Firestore, Timestamp } from "@google-cloud/firestore";
import { RAREZAS_CARTA, type CartaReciente, type RarezaCarta } from "@/lib/santa";

const DEFAULT_PROJECT_ID = "gdp-event-hdmbqh";
const COLECCION_CARTAS = "cartas";

const globalForFirestore = globalThis as typeof globalThis & {
  __correspondenciaSantaFirestore?: Firestore;
};

function obtenerFirestore(): Firestore {
  if (!globalForFirestore.__correspondenciaSantaFirestore) {
    globalForFirestore.__correspondenciaSantaFirestore = new Firestore({
      projectId: process.env.GOOGLE_CLOUD_PROJECT || DEFAULT_PROJECT_ID,
    });
  }
  return globalForFirestore.__correspondenciaSantaFirestore;
}

function normalizarFechaIso(valor: unknown): string {
  if (valor instanceof Timestamp) {
    return valor.toDate().toISOString();
  }
  if (valor instanceof Date) {
    return valor.toISOString();
  }
  if (typeof valor === "string") {
    return valor;
  }
  return new Date().toISOString();
}

function normalizarRareza(valor: unknown): RarezaCarta | undefined {
  if (
    typeof valor === "string" &&
    (RAREZAS_CARTA as readonly string[]).includes(valor)
  ) {
    return valor as RarezaCarta;
  }
  return undefined;
}

export async function guardarCartaEnFirestore(datos: {
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
  rareza: RarezaCarta;
}): Promise<string> {
  const firestore = obtenerFirestore();
  const docRef = await firestore.collection(COLECCION_CARTAS).add({
    nombre: datos.nombre,
    ciudad: datos.ciudad,
    carta: datos.carta,
    respuesta: datos.respuesta,
    rareza: datos.rareza,
    createdAt: FieldValue.serverTimestamp(),
  });
  return docRef.id;
}

export async function obtenerCartasRecientesFirestore(
  limite = 20
): Promise<CartaReciente[]> {
  const firestore = obtenerFirestore();
  const snapshot = await firestore
    .collection(COLECCION_CARTAS)
    .orderBy("createdAt", "desc")
    .limit(limite)
    .select("nombre", "ciudad", "respuesta", "rareza", "createdAt")
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    const rareza = normalizarRareza(data.rareza);
    return {
      id: doc.id,
      nombre: typeof data.nombre === "string" ? data.nombre : "",
      ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
      respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
      ...(rareza ? { rareza } : {}),
      createdAt: normalizarFechaIso(data.createdAt),
    };
  });
}
