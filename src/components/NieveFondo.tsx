import type { CSSProperties } from "react";

interface CopoNieve {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  drift: string;
  soloEscritorio: boolean;
}

type CopoStyle = CSSProperties & {
  "--nieve-opacidad": number;
  "--nieve-deriva": string;
};

const COPOS_NIEVE: CopoNieve[] = [
  { id: 1, left: "4%", size: 7, duration: "13s", delay: "-4s", opacity: 0.38, drift: "18px", soloEscritorio: false },
  { id: 2, left: "11%", size: 10, duration: "17s", delay: "-11s", opacity: 0.45, drift: "-14px", soloEscritorio: true },
  { id: 3, left: "16%", size: 8, duration: "15s", delay: "-2s", opacity: 0.34, drift: "12px", soloEscritorio: false },
  { id: 4, left: "22%", size: 11, duration: "19s", delay: "-9s", opacity: 0.48, drift: "-18px", soloEscritorio: true },
  { id: 5, left: "28%", size: 6, duration: "12s", delay: "-6s", opacity: 0.32, drift: "14px", soloEscritorio: false },
  { id: 6, left: "34%", size: 9, duration: "16s", delay: "-13s", opacity: 0.42, drift: "-12px", soloEscritorio: true },
  { id: 7, left: "40%", size: 8, duration: "14s", delay: "-5s", opacity: 0.36, drift: "16px", soloEscritorio: false },
  { id: 8, left: "46%", size: 12, duration: "20s", delay: "-15s", opacity: 0.5, drift: "-20px", soloEscritorio: true },
  { id: 9, left: "52%", size: 7, duration: "11s", delay: "-3s", opacity: 0.35, drift: "10px", soloEscritorio: false },
  { id: 10, left: "58%", size: 10, duration: "18s", delay: "-8s", opacity: 0.44, drift: "-16px", soloEscritorio: true },
  { id: 11, left: "64%", size: 9, duration: "15s", delay: "-12s", opacity: 0.4, drift: "15px", soloEscritorio: false },
  { id: 12, left: "70%", size: 6, duration: "13s", delay: "-7s", opacity: 0.3, drift: "-10px", soloEscritorio: true },
  { id: 13, left: "75%", size: 11, duration: "19s", delay: "-14s", opacity: 0.46, drift: "18px", soloEscritorio: false },
  { id: 14, left: "81%", size: 8, duration: "14s", delay: "-1s", opacity: 0.36, drift: "-14px", soloEscritorio: false },
  { id: 15, left: "86%", size: 10, duration: "17s", delay: "-10s", opacity: 0.42, drift: "12px", soloEscritorio: true },
  { id: 16, left: "91%", size: 7, duration: "12s", delay: "-6s", opacity: 0.34, drift: "-12px", soloEscritorio: false },
  { id: 17, left: "95%", size: 9, duration: "16s", delay: "-13s", opacity: 0.4, drift: "14px", soloEscritorio: true },
  { id: 18, left: "98%", size: 8, duration: "15s", delay: "-9s", opacity: 0.36, drift: "-16px", soloEscritorio: false },
];

export function NieveFondo() {
  return (
    <div
      aria-hidden="true"
      className="nieve-fondo pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {COPOS_NIEVE.map((copo) => {
        const style: CopoStyle = {
          left: copo.left,
          width: copo.size,
          height: copo.size,
          animationDuration: copo.duration,
          animationDelay: copo.delay,
          "--nieve-opacidad": copo.opacity,
          "--nieve-deriva": copo.drift,
        };

        return (
          <span
            key={copo.id}
            style={style}
            className={`copo-nieve${copo.soloEscritorio ? " hidden sm:block" : ""}`}
          />
        );
      })}
    </div>
  );
}
