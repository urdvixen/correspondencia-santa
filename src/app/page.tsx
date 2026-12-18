"use client";

import { useCallback, useEffect, useState } from "react";
import { BuzonPostal, type PestanaBuzon } from "@/components/BuzonPostal";
import { CartelSeBuscaSanta } from "@/components/CartelSeBuscaSanta";
import { ContadorSanta } from "@/components/ContadorSanta";
import { FormularioCarta } from "@/components/FormularioCarta";
import type { CartaRegistro } from "@/lib/santa";

export default function HomePage() {
  const [cartasRecientes, setCartasRecientes] = useState<CartaRegistro[]>([]);
  const [postalActiva, setPostalActiva] = useState<CartaRegistro | null>(null);
  const [pestanaActiva, setPestanaActiva] = useState<PestanaBuzon>("postal");
  const [enviando, setEnviando] = useState(false);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);
  const [errorApi, setErrorApi] = useState<string | null>(null);

  const cargarCartasRecientes = useCallback(async () => {
    try {
      const response = await fetch("/api/cartas", { cache: "no-store" });
      if (!response.ok) return;
      const data = (await response.json()) as { cartas?: CartaRegistro[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Si falla la carga inicial, mantenemos el estado vacío sin bloquear el envío
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    let cancelado = false;

    fetch("/api/cartas", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { cartas?: CartaRegistro[] } | null) => {
        if (!cancelado && data && Array.isArray(data.cartas)) {
          setCartasRecientes(data.cartas);
        }
      })
      .catch(() => {
        // Si falla la carga inicial, mantenemos el estado vacío sin bloquear el envío
      })
      .finally(() => {
        if (!cancelado) {
          setCargandoRecientes(false);
        }
      });

    return () => {
      cancelado = true;
    };
  }, []);

  const manejarEnvioCarta = async (datos: {
    nombre: string;
    ciudad: string;
    carta: string;
  }): Promise<boolean> => {
    setEnviando(true);
    setErrorApi(null);
    setPestanaActiva("postal");

    try {
      const [response] = await Promise.all([
        fetch("/api/carta", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(datos),
        }),
        new Promise((resolve) => setTimeout(resolve, 650)),
      ]);

      const payload = (await response.json()) as {
        respuesta?: string;
        carta?: CartaRegistro;
        error?: string;
      };

      if (!response.ok || !payload.respuesta) {
        setErrorApi(
          payload.error ?? "No pudimos enviar tu carta. Inténtalo de nuevo."
        );
        return false;
      }

      const postalRecibida: CartaRegistro = payload.carta
        ? { ...payload.carta, respuesta: payload.respuesta }
        : {
            id: crypto.randomUUID(),
            nombre: datos.nombre,
            ciudad: datos.ciudad,
            carta: datos.carta,
            respuesta: payload.respuesta,
            createdAt: new Date().toISOString(),
          };

      setPostalActiva(postalRecibida);
      setCartasRecientes((previas) => [
        postalRecibida,
        ...previas.filter((item) => item.id !== postalRecibida.id),
      ]);
      void cargarCartasRecientes();
      return true;
    } catch {
      setErrorApi(
        "Ocurrió un problema de conexión con el Polo Norte. Intenta nuevamente."
      );
      return false;
    } finally {
      setEnviando(false);
    }
  };

  const manejarSeleccionarCarta = (carta: CartaRegistro) => {
    setPostalActiva(carta);
    setPestanaActiva("postal");
  };

  return (
    <div className="relative z-10 min-h-screen text-[#231917]">
      <header className="border-b-4 border-[#6B0F1E] bg-gradient-to-b from-[#9B1B30] to-[#7D1425] text-[#FFFDF9]">
        <div
          aria-hidden="true"
          className="lego-strip h-3 w-full bg-[#7D1425] border-b border-white/15"
        />
        <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-8 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#F6D58E] uppercase">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 28 18"
                  className="h-4 w-6 shrink-0 text-[#F5B800]"
                  fill="currentColor"
                >
                  <rect x="4" y="1" width="6" height="3" rx="1" />
                  <rect x="18" y="1" width="6" height="3" rx="1" />
                  <rect x="1" y="4" width="26" height="13" rx="2" />
                </svg>
                Servicio Postal del Polo Norte · Edición Bloques
              </p>
              <h1 className="mt-1.5 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
                La Correspondencia de Santa
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#FCEFE8] sm:text-base">
                Envía tu carta navideña y recibe una postal personalizada firmada por Santa desde su taller nevado.
              </p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-white/25 border-b-2 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-[#FFF8EE]">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-[#6EE7B7]"
              />
              Elfos recibiendo correspondencia
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-9 lg:px-8">
        <section
          aria-label="Cuenta regresiva y cartel de Se Busca de Santa"
          className="mb-6 rounded-2xl border-2 border-[#E2D0B5] border-b-4 bg-white/95 p-4 shadow-sm sm:mb-8 sm:p-6"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContadorSanta />
            </div>
            <div className="flex justify-center border-t border-dashed border-[#E5D5BE] pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <CartelSeBuscaSanta />
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <FormularioCarta
              enviando={enviando}
              errorExterno={errorApi}
              onEnviar={manejarEnvioCarta}
            />
          </div>

          <div className="lg:col-span-7">
            <BuzonPostal
              pestanaActiva={pestanaActiva}
              onCambiarPestana={setPestanaActiva}
              enviando={enviando}
              postalActiva={postalActiva}
              cartasRecientes={cartasRecientes}
              cargandoRecientes={cargandoRecientes}
              onSeleccionarCarta={manejarSeleccionarCarta}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
