type Props = { label: string; className?: string };

/** Rótulo editorial de sección: solo el nombre, sin numeración. */
export default function SectionLabel({ label, className = "" }: Props) {
  return <p className={`eyebrow ${className}`}>{label}</p>;
}
