/**
 * Texto que aparece "escribiéndose" de izquierda a derecha.
 * Truco solo con transform: el marco (con overflow oculto) entra desde la
 * izquierda mientras el texto se mueve en sentido contrario, así el texto
 * queda quieto y solo crece la parte visible.
 * Lo animan Hero.tsx (al cargar) y useScrollReveal (al entrar en pantalla).
 * Sin JavaScript o con "reducir movimiento" se ve completo.
 */
export default function WriteOn({ children }: { children: string }) {
  return (
    <span
      data-write
      className="-mx-[0.35em] inline-block overflow-hidden px-[0.35em] pb-[0.25em] -mb-[0.25em]"
    >
      <span data-write-inner className="inline-block">
        {children}
      </span>
    </span>
  );
}
