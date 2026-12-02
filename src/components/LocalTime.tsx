"use client";

import { useEffect, useState } from "react";
import { contact, ui } from "@/content/site";

/** Hora actual en la ciudad del estudio (zona horaria en `contact.timeZone`). */
function now() {
  return new Intl.DateTimeFormat("es-MX", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: contact.timeZone,
  }).format(new Date());
}

/**
 * Reloj discreto: "14:32". Se pinta solo en el navegador (evita
 * diferencias entre servidor y cliente) y se actualiza cada 20 s.
 */
export default function LocalTime({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(now());
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);

  if (!time) return null;
  const city = contact.city.split(",")[0];
  return (
    <span className={className}>
      <span className="sr-only">
        {ui.localTime} en {city}:{" "}
      </span>
      <time className="tabular-nums">
        {time}
      </time>
    </span>
  );
}
