type Props = {
  className?: string;
  size?: "sm" | "lg";
};

/** Logotipo tipográfico: LÉAME en Bodoni, "Creative Studio" espaciado. */
export default function Logo({ className = "", size = "sm" }: Props) {
  const big = size === "lg";
  return (
    <span
      className={`inline-flex flex-col items-center leading-none ${className}`}
    >
      <span
        className={`font-display font-medium ${
          big
            ? "text-[clamp(2.5rem,6vw,4rem)] tracking-[0.06em]"
            : "text-[1.35rem] tracking-[0.08em]"
        }`}
      >
        LÉAME
      </span>{" "}
      <span
        className={`font-sans font-normal uppercase ${
          big
            ? "mt-2 text-[0.62rem] tracking-[0.5em] pl-[0.5em]"
            : "mt-1 text-[0.625rem] tracking-[0.34em] pl-[0.34em]"
        }`}
      >
        Creative Studio
      </span>
    </span>
  );
}
