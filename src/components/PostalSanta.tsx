"use client";

import type { CartaRegistro } from "@/lib/santa";

interface PostalSantaProps {
  carta: CartaRegistro;
}

function formatearFecha(iso: string): string {
  const fecha = new Date(iso);
  if (Number.isNaN(fecha.getTime())) return "Hoy";
  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(fecha);
}

export function PostalSanta({ carta }: PostalSantaProps) {
  return (
    <article
      aria-label={`Postal de Santa para ${carta.nombre}`}
      className="postal-sello rounded-lg shadow-md"
    >
      <div className="overflow-hidden rounded-sm border border-[#D8C19B] bg-[#FFFDF7]">
        <div className="borde-postal h-2.5 w-full" aria-hidden="true" />

        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-dashed border-[#D8C19B] pb-4">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#1B4332] uppercase">
                Correo Aéreo del Polo Norte
              </p>
              <p className="mt-1 font-serif text-lg font-bold text-[#9B1B30]">
                Para: {carta.nombre} · {carta.ciudad}
              </p>
              <p className="mt-0.5 text-xs text-[#6B5449]">
                Matasellos oficial · {formatearFecha(carta.createdAt)}
              </p>
            </div>

            <div className="flex items-center gap-2.5" aria-hidden="true">
              <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#9B1B30]/75 bg-[#9B1B30]/5 text-center text-[#9B1B30] -rotate-6">
                <span className="text-[8px] font-bold tracking-wider uppercase">
                  Polo Norte
                </span>
                <span className="font-serif text-sm font-bold leading-none">
                  24 Dic
                </span>
                <span className="text-[7px] font-semibold uppercase">
                  Expreso
                </span>
              </div>

              <div className="estampilla-postal shrink-0 shadow-xs">
                <div className="flex h-16 w-14 flex-col items-center justify-between border border-[#F6D58E]/80 bg-[#8B172A] px-1.5 py-1.5 text-center text-[#FFFDF7]">
                  <span className="text-[7px] font-bold tracking-widest text-[#F6D58E] uppercase">
                    Polar
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6 text-[#F6D58E]"
                    fill="currentColor"
                  >
                    <path d="M12 2l2.39 5.54L20.4 8.2l-4.54 4.02 1.32 5.93L12 15.1l-5.18 3.05 1.32-5.93L3.6 8.2l6.01-.66L12 2z" />
                  </svg>
                  <span className="font-serif text-[10px] font-bold tracking-wide">
                    NP•24
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 whitespace-pre-line font-handwriting text-[23px] leading-[1.45] font-medium text-[#231917] sm:text-[26px]">
            {carta.respuesta}
          </div>

          <div className="mt-4 flex justify-end border-b border-dashed border-[#E6D5B8] pb-5">
            <div className="text-right">
              <p className="font-handwriting text-3xl font-bold leading-tight text-[#9B1B30] sm:text-[34px]">
                Santa Claus, Polo Norte
              </p>
              <span
                aria-hidden="true"
                className="mt-1 ml-auto block h-0.5 w-44 rounded-full bg-gradient-to-r from-transparent via-[#9B1B30]/60 to-[#1B4332]/70"
              />
            </div>
          </div>

          {carta.carta ? (
            <div className="mt-5 rounded-lg border border-[#EFE3D0] bg-[#FDF8F0] px-4 py-3">
              <p className="text-xs font-semibold tracking-wide text-[#5A463E] uppercase">
                Tu carta enviada
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#3E2F29]">
                “{carta.carta}”
              </p>
            </div>
          ) : null}
        </div>

        <div className="borde-postal h-2.5 w-full" aria-hidden="true" />
      </div>
    </article>
  );
}
