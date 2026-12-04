"use client";

import { useEffect, useState } from "react";
import { contact, ui } from "@/content/site";

/* Un solo formateador para toda la página (crearlo es caro). */
let formatter: Intl.DateTimeFormat | null = null;
function now() {
  formatter ??= new Intl.DateTimeFormat("es-MX", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: contact.timeZone,
  });
  return formatter.format(new Date());
}

/**
 * Reloj discreto: "14:32". Se pinta solo en el navegador (evita
 * diferencias entre servidor y cliente) y cambia justo al cambiar el minuto.
 */
export default function LocalTime({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    let timer = 0;
    const tick = () => {
      setTime(now());
      // Siguiente actualización al inicio del próximo minuto.
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, []);

  if (!time) return null;
  const city = contact.city.split(",")[0];
  const [hh, mm] = time.split(":");
  return (
    <span className={className}>
      <span className="sr-only">
        {ui.localTime} en {city}:{" "}
      </span>
      {/* Los dos puntos laten como un reloj (solo opacidad). */}
      <time dateTime={time} className="tabular-nums">
        {hh}
        <span className="clock-colon">:</span>
        {mm}
      </time>
    </span>
  );
}
