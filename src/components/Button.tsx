"use client";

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
    solid: "bg-rosa text-tinta hover:bg-crema",
    outline:
      "border border-crema/45 text-crema hover:border-crema hover:bg-crema/10",
  },
  light: {
    solid: "bg-vino text-crema hover:bg-vino-profundo",
    outline:
      "border border-vino/40 text-vino hover:border-vino hover:bg-vino/5",
  },
};

/**
 * Botón de la marca: al pasar el cursor cambia de color (200 ms) y al
 * presionarlo se hunde un poco (scale 0.97), para sentir que respondió.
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
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`relative inline-flex items-center justify-center rounded-full font-medium tracking-[0.02em] transition-[color,background-color,border-color,transform] duration-200 ease-leame active:scale-[0.97] active:duration-100 ${
        size === "sm" ? "min-h-11 px-5 text-sm" : "min-h-12 px-7 text-[0.95rem]"
      } ${styles[tone][variant]} ${className}`}
    >
      {children}
    </a>
  );
}
