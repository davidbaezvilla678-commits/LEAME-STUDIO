type Props = { index: string; label: string; className?: string };

/** Rótulo editorial: número + línea + nombre de la sección. */
export default function SectionLabel({ index, label, className = "" }: Props) {
  return (
    <p className={`eyebrow flex items-center gap-4 ${className}`}>
      <span className="font-display text-sm tracking-normal normal-case italic">
        {index}
      </span>
      <span aria-hidden data-draw className="h-px w-10 bg-current opacity-40" />
      <span>{label}</span>
    </p>
  );
}
