"use client";

import { useEffect, useState } from "react";

interface TiempoRestante {
  esNavidad: boolean;
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
}

function calcularTiempoRestante(ahora: Date): TiempoRestante {
  if (ahora.getMonth() === 11 && ahora.getDate() === 25) {
    return {
      esNavidad: true,
      dias: 0,
      horas: 0,
      minutos: 0,
      segundos: 0,
    };
  }

  let anioObjetivo = ahora.getFullYear();
  const navidadEsteAnio = new Date(anioObjetivo, 11, 25, 0, 0, 0, 0);
  if (ahora >= navidadEsteAnio) {
    anioObjetivo += 1;
  }

  const objetivo = new Date(anioObjetivo, 11, 25, 0, 0, 0, 0);
  const diffMs = Math.max(0, objetivo.getTime() - ahora.getTime());
  const totalSegundos = Math.floor(diffMs / 1000);

  const dias = Math.floor(totalSegundos / 86400);
  const horas = Math.floor((totalSegundos % 86400) / 3600);
  const minutos = Math.floor((totalSegundos % 3600) / 60);
  const segundos = totalSegundos % 60;

  return {
    esNavidad: false,
    dias,
    horas,
    minutos,
    segundos,
  };
}

function dosDigitos(valor: number): string {
  return String(valor).padStart(2, "0");
}

export function ContadorSanta() {
  const [tiempo, setTiempo] = useState<TiempoRestante | null>(null);

  useEffect(() => {
    const actualizar = () => {
      setTiempo(calcularTiempoRestante(new Date()));
    };

    const initId = window.setTimeout(actualizar, 0);
    const intervalId = window.setInterval(actualizar, 1000);

    return () => {
      window.clearTimeout(initId);
      window.clearInterval(intervalId);
    };
  }, []);

  const bloques = [
    {
      etiqueta: "Días",
      valor: tiempo ? dosDigitos(tiempo.dias) : "--",
      clases: "bg-[#C91A09] border-[#8E1206] text-white",
      studClases: "bg-[#C91A09] border-[#8E1206]",
    },
    {
      etiqueta: "Horas",
      valor: tiempo ? dosDigitos(tiempo.horas) : "--",
      clases: "bg-[#1B6B3A] border-[#114626] text-white",
      studClases: "bg-[#1B6B3A] border-[#114626]",
    },
    {
      etiqueta: "Minutos",
      valor: tiempo ? dosDigitos(tiempo.minutos) : "--",
      clases: "bg-[#F5B800] border-[#BA8B00] text-[#231917]",
      studClases: "bg-[#F5B800] border-[#BA8B00]",
    },
    {
      etiqueta: "Segundos",
      valor: tiempo ? dosDigitos(tiempo.segundos) : "--",
      clases: "bg-[#0055BF] border-[#003A82] text-white",
      studClases: "bg-[#0055BF] border-[#003A82]",
    },
  ];

  return (
    <section
      aria-label="Cuenta regresiva para la llegada de Santa"
      className="mb-6 rounded-2xl border-2 border-[#E2D0B5] border-b-4 bg-white/95 p-4 shadow-sm sm:mb-8 sm:p-5"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B800]/20 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#6E4F00] uppercase">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full bg-[#C91A09]"
            />
            Radar del Trineo
          </span>
          <h2 className="mt-1.5 font-serif text-xl font-bold text-[#231917] sm:text-2xl">
            Cuenta regresiva para la llegada de Santa
          </h2>
          <p className="mt-0.5 text-xs text-[#5A463E] sm:text-sm">
            Cada bloque nos acerca a la noche mágica del 25 de diciembre.
          </p>
        </div>

        {tiempo?.esNavidad ? (
          <div
            role="status"
            className="rounded-xl border-2 border-[#BA8B00] border-b-4 bg-[#F5B800] px-5 py-3 text-center font-serif text-lg font-bold text-[#231917] shadow-xs sm:text-xl"
          >
            ¡Santa ya llegó! ¡Feliz Navidad!
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2.5 pt-1 sm:gap-3">
            {bloques.map((bloque) => (
              <div key={bloque.etiqueta} className="relative pt-1.5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-1/2 flex -translate-x-1/2 gap-2"
                >
                  <span
                    className={`h-2 w-4 rounded-t-sm border-x border-t ${bloque.studClases}`}
                  />
                  <span
                    className={`h-2 w-4 rounded-t-sm border-x border-t ${bloque.studClases}`}
                  />
                </div>
                <div
                  className={`flex min-w-[64px] flex-col items-center justify-center rounded-lg border border-b-4 px-2.5 py-2 text-center shadow-xs sm:min-w-[82px] sm:px-3.5 sm:py-2.5 ${bloque.clases}`}
                >
                  <span className="font-sans text-xl font-extrabold leading-none tracking-tight tabular-nums sm:text-2xl">
                    {bloque.valor}
                  </span>
                  <span className="mt-1 text-[10px] font-bold tracking-wider uppercase opacity-90 sm:text-[11px]">
                    {bloque.etiqueta}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
