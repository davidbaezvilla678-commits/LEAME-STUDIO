"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

type Variant = "solid" | "outline";
type Size = "md" | "sm";
type Tone = "dark" | "light";

type Props = {
  href: string;
  children: string;
  variant?: Variant;
  /** Fondo sobre el que vive el botón */
  tone?: Tone;
  onClick?: () => void;
  className?: string;
  external?: boolean;
  size?: Size;
};

const styles: Record<Tone, Record<Variant, string>> = {
  dark: {
    solid: "bg-rosa text-tinta",
    outline: "border border-crema/45 text-crema hover:border-crema",
  },
  light: {
    solid: "bg-vino text-crema",
    outline: "border border-vino/40 text-vino hover:border-vino",
  },
};

/**
 * Botón con efecto magnético sutil (sigue al puntero unos px),
 * estado de presión a scale 0.97 y texto que rueda al pasar el cursor.
 */
export default function Button({
  href,
  children,
  variant = "solid",
  tone = "dark",
  onClick,
  className = "",
  external,
  size = "md",
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.5 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium tracking-[0.02em] transition-colors duration-300 ${
        size === "sm" ? "min-h-11 px-5 text-sm" : "min-h-12 px-7 text-[0.95rem]"
      } ${styles[tone][variant]} ${className}`}
    >
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-leame group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-leame group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
    </motion.a>
  );
}
