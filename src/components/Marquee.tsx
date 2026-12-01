"use client";

import { useState } from "react";
import { marquee, ui } from "@/content/site";

/**
 * Cinta lenta con los servicios. Se pausa con el botón (teclado y táctil),
 * al pasar el cursor, y queda quieta con "reducir movimiento".
 */
export default function Marquee() {
  const [paused, setPaused] = useState(false);

  const row = (
    <ul className="flex shrink-0 items-center">
      {marquee.map((item) => (
        <li
          key={item}
          className="flex items-center font-display text-[clamp(2rem,5vw,4.2rem)] leading-none font-normal whitespace-nowrap italic"
        >
          <span className="px-[0.45em]">{item}</span>
          <span className="text-rosa not-italic">·</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="on-dark relative z-[1] overflow-hidden bg-vino text-crema">
      <p className="sr-only">Servicios: {marquee.join(", ")}.</p>
      <div className="py-8 md:py-12">
        <div
          aria-hidden
          className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none"
          style={paused ? { animationPlayState: "paused" } : undefined}
        >
          {row}
          {row}
        </div>
      </div>
      <div className="flex justify-end border-t border-crema/10 px-3 sm:px-5 motion-reduce:hidden">
        <button
          type="button"
          aria-pressed={paused}
          aria-label={ui.marqueeLabel}
          onClick={() => setPaused((p) => !p)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-xs font-medium tracking-[0.18em] text-crema/80 uppercase transition-colors duration-300 hover:text-crema active:scale-[0.97]"
        >
          <svg aria-hidden viewBox="0 0 12 12" className="size-3">
            {paused ? (
              <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" />
            ) : (
              <path d="M3 1.5h2v9H3zM7 1.5h2v9H7z" fill="currentColor" />
            )}
          </svg>
          <span aria-hidden>{paused ? ui.marqueePlay : ui.marqueePause}</span>
        </button>
      </div>
    </div>
  );
}
