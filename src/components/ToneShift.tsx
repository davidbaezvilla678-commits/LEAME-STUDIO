"use client";

import { useRef } from "react";
import { getGsap, MOTION_OK } from "@/lib/gsap";
import { useIsoLayoutEffect } from "@/lib/motion";
import { whenIdle } from "@/lib/idle";

/**
 * Capa fija color crema cuya opacidad está atada al scroll:
 * el fondo pasa del vino del hero al crema de servicios.
 * (Solo opacidad, así se mantiene fluido.)
 */
export default function ToneShift() {
  const ref = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const layer = ref.current;
    if (!layer) return;
    const { gsap } = getGsap();
    let mm: ReturnType<typeof gsap.matchMedia> | undefined;
    const cancel = whenIdle(() => {
    mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      gsap.fromTo(
        layer,
        { opacity: 0 },
        {
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: "#servicios", start: "top bottom", end: "top 45%", scrub: true },
        },
      );
    });
    }, 600);
    return () => {
      cancel();
      mm?.revert();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[100lvh] bg-crema opacity-0"
    />
  );
}
