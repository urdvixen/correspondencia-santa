"use client";

import { useState, type FormEvent } from "react";
import { MAX_CARTA_LENGTH, MAX_CIUDAD_LENGTH, MAX_NOMBRE_LENGTH } from "@/lib/santa";

interface SugerenciaCarta {
  etiqueta: string;
  texto: string;
}

const SUGERENCIAS_RAPIDAS: SugerenciaCarta[] = [
  {
    etiqueta: "Paz y familia",
    texto:
      "Querido Santa, este año quiero agradecer por mi familia y pedir mucha salud, unión y momentos felices alrededor del árbol.",
  },
  {
    etiqueta: "Saludo a los elfos",
    texto:
      "¡Hola Santa! Gracias a ti y a los elfos por trabajar con tanto cariño. Les dejaré galletas recién horneadas junto a la ventana.",
  },
  {
    etiqueta: "Para Rodolfo",
    texto:
      "Querido Santa, mándale un abrazo grande a Rodolfo y a los renos. Espero que su nariz brillante ilumine nuestro cielo esta Nochebuena.",
  },
  {
    etiqueta: "Un deseo especial",
    texto:
      "Este año me esforcé mucho por aprender y ayudar en casa. Mi mayor deseo es un libro de aventuras y mucha alegría para quienes quiero.",
  },
  {
    etiqueta: "Año nuevo con luz",
    texto:
      "Gracias por la magia de cada diciembre, Santa. Deseo que el próximo año traiga esperanza, risas y buenos amigos a mi ciudad.",
  },
];

interface FormularioCartaProps {
  enviando: boolean;
  errorExterno: string | null;
  onEnviar: (datos: { nombre: string; ciudad: string; carta: string }) => Promise<boolean>;
}

export function FormularioCarta({
  enviando,
  errorExterno,
  onEnviar,
}: FormularioCartaProps) {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");
  const [errorLocal, setErrorLocal] = useState<string | null>(null);

  const caracteresRestantes = MAX_CARTA_LENGTH - carta.length;
  const mensajeError = errorLocal ?? errorExterno;

  const aplicarSugerencia = (textoSugerencia: string) => {
    setErrorLocal(null);
    setCarta(textoSugerencia.slice(0, MAX_CARTA_LENGTH));
  };

  const manejarEnvio = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorLocal(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setErrorLocal(
        "Por favor completa tu nombre, tu ciudad y tu carta antes de enviarla al Polo Norte."
      );
      return;
    }

    if (cartaLimpia.length > MAX_CARTA_LENGTH) {
      setErrorLocal(
        `Tu carta no puede exceder los ${MAX_CARTA_LENGTH} caracteres.`
      );
      return;
    }

    const exito = await onEnviar({
      nombre: nombreLimpio,
      ciudad: ciudadLimpia,
      carta: cartaLimpia,
    });

    if (exito) {
      setCarta("");
    }
  };

  return (
    <section
      aria-labelledby="titulo-formulario"
      className="rounded-2xl border-2 border-[#E5D5BE] border-b-4 bg-white p-5 shadow-sm sm:p-7"
    >
      <div className="mb-5 flex items-start justify-between gap-3 border-b border-[#EFE3D0] pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#9B1B30]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#9B1B30] uppercase">
            Taller de Cartas
          </span>
          <h2
            id="titulo-formulario"
            className="mt-2 font-serif text-2xl font-bold text-[#231917]"
          >
            Escribe tu carta
          </h2>
          <p className="mt-1 text-sm text-[#5A463E]">
            Cuéntale a Santa tus deseos y los elfos la llevarán directo al Polo Norte.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 pt-1" aria-hidden="true">
          <span className="h-3 w-3 rounded-full border border-[#8E1206] bg-[#C91A09]" />
          <span className="h-3 w-3 rounded-full border border-[#114626] bg-[#1B6B3A]" />
          <span className="h-3 w-3 rounded-full border border-[#BA8B00] bg-[#F5B800]" />
        </div>
      </div>

      <form onSubmit={manejarEnvio} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="campo-nombre"
              className="mb-1.5 block text-sm font-semibold text-[#2E211D]"
            >
              Tu nombre
            </label>
            <input
              id="campo-nombre"
              name="nombre"
              type="text"
              required
              maxLength={MAX_NOMBRE_LENGTH}
              value={nombre}
              onChange={(e) => {
                setNombre(e.target.value);
                if (errorLocal) setErrorLocal(null);
              }}
              placeholder="Ej. Sofía Ramírez"
              disabled={enviando}
              className="w-full rounded-xl border border-[#D8C6AD] bg-[#FFFDF9] px-3.5 py-2.5 text-base text-[#231917] placeholder:text-[#8E796D] transition-colors focus:border-[#9B1B30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9B1B30]/20 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="campo-ciudad"
              className="mb-1.5 block text-sm font-semibold text-[#2E211D]"
            >
              Tu ciudad
            </label>
            <input
              id="campo-ciudad"
              name="ciudad"
              type="text"
              required
              maxLength={MAX_CIUDAD_LENGTH}
              value={ciudad}
              onChange={(e) => {
                setCiudad(e.target.value);
                if (errorLocal) setErrorLocal(null);
              }}
              placeholder="Ej. Guadalajara"
              disabled={enviando}
              className="w-full rounded-xl border border-[#D8C6AD] bg-[#FFFDF9] px-3.5 py-2.5 text-base text-[#231917] placeholder:text-[#8E796D] transition-colors focus:border-[#9B1B30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9B1B30]/20 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="campo-carta"
              className="block text-sm font-semibold text-[#2E211D]"
            >
              Tu carta para Santa
            </label>
            <span
              className={`text-xs font-semibold tabular-nums ${
                caracteresRestantes <= 40 ? "text-[#9B1B30]" : "text-[#5A463E]"
              }`}
              aria-live="polite"
            >
              {carta.length} / {MAX_CARTA_LENGTH}
            </span>
          </div>

          <textarea
            id="campo-carta"
            name="carta"
            required
            rows={5}
            maxLength={MAX_CARTA_LENGTH}
            value={carta}
            onChange={(e) => {
              setCarta(e.target.value);
              if (errorLocal) setErrorLocal(null);
            }}
            placeholder="Querido Santa, este año quiero contarte..."
            disabled={enviando}
            className="w-full resize-y rounded-xl border border-[#D8C6AD] bg-[#FFFDF9] px-3.5 py-3 text-base leading-relaxed text-[#231917] placeholder:text-[#8E796D] transition-colors focus:border-[#9B1B30] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#9B1B30]/20 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold tracking-wide text-[#1B4332] uppercase">
            Sugerencias rápidas para tu carta
          </p>
          <div className="flex flex-wrap gap-2">
            {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
              <button
                key={sugerencia.etiqueta}
                type="button"
                disabled={enviando}
                onClick={() => aplicarSugerencia(sugerencia.texto)}
                className="rounded-lg border border-b-2 border-[#1B4332]/30 bg-[#F4F8F5] px-3 py-1.5 text-xs font-medium text-[#1B4332] transition-all hover:border-[#1B4332] hover:bg-[#1B4332] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4332]/30 active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
              >
                + {sugerencia.etiqueta}
              </button>
            ))}
          </div>
        </div>

        {mensajeError ? (
          <div
            role="alert"
            className="rounded-xl border border-[#9B1B30]/35 bg-[#9B1B30]/8 px-4 py-3 text-sm font-medium text-[#7E1224]"
          >
            {mensajeError}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={enviando}
          className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#6B0F1E] border-b-4 bg-[#9B1B30] px-5 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-[#821527] focus:outline-none focus:ring-2 focus:ring-[#9B1B30] focus:ring-offset-2 active:translate-y-0.5 disabled:cursor-not-allowed disabled:bg-[#9B1B30]/70"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 2L11 13" />
            <path d="M22 2L15 22L11 13L2 9L22 2Z" />
          </svg>
          <span>
            {enviando ? "Enviando al Polo Norte..." : "Enviar carta al Polo Norte"}
          </span>
        </button>
      </form>
    </section>
  );
}
