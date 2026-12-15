import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import {
  MAX_CARTA_LENGTH,
  MAX_CIUDAD_LENGTH,
  MAX_NOMBRE_LENGTH,
  type CartaRegistro,
} from "@/lib/santa";
import { guardarCarta, obtenerCartasRecientes } from "@/lib/store";

const MODELO_GEMINI = "gemini-3.8-flash";
const VERTEX_PROJECT = "gdp-event-hdmbqh";
const VERTEX_LOCATION = "global";

const INSTRUCCION_SANTA = [
  "Eres Santa Claus un hombre mayor que ama los anime y videojuegos escribiendo una postal navideña real desde tu taller en el Polo Norte.",
  "Responde siempre en español con un tono cálido, alegre, cercano, mágico y apropiado para todas las edades.",
  "Dirígete al remitente por su nombre, menciona su ciudad y responde con cariño a los deseos o mensajes específicos de su carta.",
  "Incluye alguna mención natural a los elfos, a Rodolfo el reno, al trineo, los renos, los duendes o la Señora Claus.",
  "Escribe entre 2 y 3 párrafos breves (máximo unas 140 palabras) y termina con una frase corta de despedida (por ejemplo: 'Con todo mi cariño navideño,'), SIN añadir la firma 'Santa Claus, Polo Norte' porque la postal la muestra aparte.",
].join(" ");

interface CuerpoPostCarta {
  nombre?: unknown;
  ciudad?: unknown;
  carta?: unknown;
}

export async function GET() {
  const cartas = obtenerCartasRecientes();
  return NextResponse.json(
    { cartas },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function POST(request: Request) {
  let body: CuerpoPostCarta;
  try {
    body = (await request.json()) as CuerpoPostCarta;
  } catch {
    return NextResponse.json(
      { error: "El formato de la solicitud no es un JSON válido." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Debes enviar tu nombre, ciudad y carta para Santa." },
      { status: 400 }
    );
  }

  const nombre = typeof body.nombre === "string" ? body.nombre.trim() : "";
  const ciudad = typeof body.ciudad === "string" ? body.ciudad.trim() : "";
  const carta = typeof body.carta === "string" ? body.carta.trim() : "";

  if (!nombre || !ciudad || !carta) {
    return NextResponse.json(
      {
        error:
          "Todos los campos son obligatorios: completa tu nombre, tu ciudad y tu carta para Santa.",
      },
      { status: 400 }
    );
  }

  if (nombre.length > MAX_NOMBRE_LENGTH) {
    return NextResponse.json(
      {
        error: `Tu nombre no puede superar los ${MAX_NOMBRE_LENGTH} caracteres.`,
      },
      { status: 400 }
    );
  }

  if (ciudad.length > MAX_CIUDAD_LENGTH) {
    return NextResponse.json(
      {
        error: `Tu ciudad no puede superar los ${MAX_CIUDAD_LENGTH} caracteres.`,
      },
      { status: 400 }
    );
  }

  if (carta.length > MAX_CARTA_LENGTH) {
    return NextResponse.json(
      {
        error: `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres (enviaste ${carta.length}).`,
      },
      { status: 400 }
    );
  }

  const ai = new GoogleGenAI({
    vertexai: true,
    project: VERTEX_PROJECT,
    location: VERTEX_LOCATION,
  });

  let respuesta = "";
  try {
    const result = await ai.models.generateContent({
      model: MODELO_GEMINI,
      contents: `Nombre del remitente: ${nombre}\nCiudad: ${ciudad}\nCarta para Santa:\n${carta}`,
      config: {
        systemInstruction: INSTRUCCION_SANTA,
        temperature: 0.85,
      },
    });

    respuesta = result.text?.trim() ?? "";
  } catch (error) {
    console.error("Error al generar respuesta de Santa con Gemini:", error);
    return NextResponse.json(
      {
        error:
          "Los elfos tuvieron un problema al contactar al Polo Norte. Inténtalo de nuevo en unos momentos.",
      },
      { status: 502 }
    );
  }

  if (!respuesta) {
    return NextResponse.json(
      {
        error:
          "Santa no pudo terminar su postal en este momento. Por favor intenta nuevamente.",
      },
      { status: 502 }
    );
  }

  const registro: CartaRegistro = {
    id: crypto.randomUUID(),
    nombre,
    ciudad,
    carta,
    respuesta,
    creadaEn: new Date().toISOString(),
  };

  guardarCarta(registro);

  return NextResponse.json({ respuesta, carta: registro }, { status: 201 });
}
