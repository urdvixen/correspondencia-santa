"use client";

import type { CartaRegistro, RarezaCarta } from "@/lib/santa";
import { PostalSanta } from "./PostalSanta";

const ESTILOS_RAREZA: Record<RarezaCarta, string> = {
  Comun: "border-[#D5C7B6] bg-[#F1ECE4] text-[#4A3B32]",
  Rara: "border-[#9BC2F5] bg-[#E8F1FD] text-[#004499]",
  Súper: "border-[#86D3A5] bg-[#E6F6EC] text-[#14532D]",
  Ultra: "border-[#EAB308] bg-[#FEF3C7] text-[#78350F]",
  Secreta: "border-[#C084FC] bg-[#F3E8FF] text-[#581C87]",
};

export type PestanaBuzon = "postal" | "recientes";

interface BuzonPostalProps {
  pestanaActiva: PestanaBuzon;
  onCambiarPestana: (pestana: PestanaBuzon) => void;
  enviando: boolean;
  postalActiva: CartaRegistro | null;
  cartasRecientes: CartaRegistro[];
  cargandoRecientes: boolean;
  onSeleccionarCarta: (carta: CartaRegistro) => void;
}

function formatearHora(iso: string): string {
  const fecha = new Date(iso);
  if (Number.isNaN(fecha.getTime())) return "";
  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(fecha);
}

export function BuzonPostal({
  pestanaActiva,
  onCambiarPestana,
  enviando,
  postalActiva,
  cartasRecientes,
  cargandoRecientes,
  onSeleccionarCarta,
}: BuzonPostalProps) {
  return (
    <section
      aria-labelledby="titulo-buzon"
      className="flex flex-col rounded-2xl border-2 border-[#E5D5BE] border-b-4 bg-white p-5 shadow-sm sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE3D0] pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1B4332]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#1B4332] uppercase">
            Oficina Postal
          </span>
          <h2
            id="titulo-buzon"
            className="mt-2 font-serif text-2xl font-bold text-[#231917]"
          >
            Buzón navideño
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Secciones del buzón postal"
          className="inline-flex w-full rounded-xl border border-[#E5D5BE] bg-[#FDF8F0] p-1 sm:w-auto"
        >
          <button
            id="tab-postal"
            type="button"
            role="tab"
            aria-selected={pestanaActiva === "postal"}
            aria-controls="panel-postal"
            onClick={() => onCambiarPestana("postal")}
            className={`flex-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition-all active:translate-y-0.5 sm:flex-initial ${
              pestanaActiva === "postal"
                ? "border-b-2 border-[#6B0F1E] bg-[#9B1B30] text-white shadow-xs"
                : "text-[#4A3831] hover:text-[#231917]"
            }`}
          >
            Postal de Santa
          </button>

          <button
            id="tab-recientes"
            type="button"
            role="tab"
            aria-selected={pestanaActiva === "recientes"}
            aria-controls="panel-recientes"
            onClick={() => onCambiarPestana("recientes")}
            className={`flex-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition-all active:translate-y-0.5 sm:flex-initial ${
              pestanaActiva === "recientes"
                ? "border-b-2 border-[#0F291E] bg-[#1B4332] text-white shadow-xs"
                : "text-[#4A3831] hover:text-[#231917]"
            }`}
          >
            Cartas recientes ({cartasRecientes.length})
          </button>
        </div>
      </div>

      <div className="mt-5 flex-1">
        {pestanaActiva === "postal" ? (
          <div
            id="panel-postal"
            role="tabpanel"
            aria-labelledby="tab-postal"
            aria-live="polite"
          >
            {enviando ? (
              <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#D8C6AD] bg-[#FDF8F0] px-6 py-12 text-center">
                <div className="animacion-envio mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#9B1B30] text-white shadow-sm">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-7 w-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </div>
                <p className="font-serif text-xl font-semibold text-[#9B1B30]">
                  Los elfos están entregando tu carta...
                </p>
                <p className="mt-2 max-w-sm text-sm text-[#5A463E]">
                  Santa la está leyendo junto a la chimenea para enviarte su postal de respuesta.
                </p>
              </div>
            ) : postalActiva ? (
              <PostalSanta carta={postalActiva} />
            ) : (
              <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#D8C6AD] bg-[#FDF8F0] px-6 py-12 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#1B4332]/10 text-[#1B4332]">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-7 w-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#231917]">
                  Tu postal aparecerá aquí
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5A463E]">
                  Completa el formulario o elige una sugerencia rápida y pulsa{" "}
                  <strong className="font-semibold text-[#9B1B30]">
                    “Enviar carta al Polo Norte”
                  </strong>{" "}
                  para recibir la respuesta de Santa.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div
            id="panel-recientes"
            role="tabpanel"
            aria-labelledby="tab-recientes"
          >
            {cargandoRecientes && cartasRecientes.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D8C6AD] bg-[#FDF8F0] px-6 py-12 text-center text-sm text-[#5A463E]">
                Cargando cartas recientes del buzón...
              </div>
            ) : cartasRecientes.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D8C6AD] bg-[#FDF8F0] px-6 py-12 text-center">
                <h3 className="font-serif text-lg font-bold text-[#231917]">
                  El buzón aún está esperando la primera carta
                </h3>
                <p className="mt-1.5 text-sm text-[#5A463E]">
                  Envía una carta desde el formulario para verla registrada aquí.
                </p>
              </div>
            ) : (
              <ul className="space-y-3.5" aria-label="Lista de cartas recientes">
                {cartasRecientes.map((item) => {
                  const esActiva = postalActiva?.id === item.id;
                  return (
                    <li
                      key={item.id}
                      className={`rounded-xl border p-4 transition-colors ${
                        esActiva
                          ? "border-[#9B1B30]/45 bg-[#FFF9F5]"
                          : "border-[#E8DAC5] bg-[#FFFDF9]"
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-serif text-base font-bold text-[#231917]">
                              {item.nombre}
                              <span className="ml-2 text-sm font-normal text-[#5A463E]">
                                · {item.ciudad}
                              </span>
                            </p>
                            {item.rareza ? (
                              <span
                                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${ESTILOS_RAREZA[item.rareza]}`}
                              >
                                Rareza: {item.rareza}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-0.5 text-xs text-[#705B50]">
                            {formatearHora(item.createdAt)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onSeleccionarCarta(item)}
                          className="rounded-lg border border-[#1B4332]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#1B4332] transition-colors hover:border-[#1B4332] hover:bg-[#1B4332] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4332]/30"
                        >
                          Ver postal de Santa
                        </button>
                      </div>

                      <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#3B2E28]">
                        {item.respuesta}
                      </p>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
