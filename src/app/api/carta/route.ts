import { NextResponse } from "next/server";
import {
  generarRespuesta,
  MAX_CARTA_LENGTH,
  MAX_CIUDAD_LENGTH,
  MAX_NOMBRE_LENGTH,
  type CartaRegistro,
} from "@/lib/santa";
import { guardarCarta, obtenerCartasRecientes } from "@/lib/store";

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

  const respuesta = await generarRespuesta({ nombre, ciudad, carta });

  const registro: CartaRegistro = {
    id: crypto.randomUUID(),
    nombre,
    ciudad,
    carta,
    respuesta,
    creadaEn: new Date().toISOString(),
  };

  guardarCarta(registro);

  return NextResponse.json({ carta: registro }, { status: 201 });
}
