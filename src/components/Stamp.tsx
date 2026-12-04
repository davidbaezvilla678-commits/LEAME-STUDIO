import { useId } from "react";
import { brand } from "@/content/site";

/**
 * Matasellos: un sello postal redondo con texto que gira alrededor y una
 * estrella al centro. Va sobre el sobre del inicio. Hero.tsx lo hace girar
 * (y acelerar con el scroll); sin JavaScript o con "reducir movimiento"
 * queda quieto.
 */
export default function Stamp({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  // Circunferencia del círculo del texto (r = 38): el texto se reparte justo.
  const length = Math.round(2 * Math.PI * 38);
  return (
    <div aria-hidden className={className}>
      <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
        <defs>
          <path
            id={`stamp-${id}`}
            d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0"
          />
        </defs>
        <circle cx="50" cy="50" r="48" className="fill-vino-profundo/85" />
        <circle
          cx="50"
          cy="50"
          r="46"
          className="fill-none stroke-rosa/45"
          strokeWidth="0.5"
        />
        <circle
          cx="50"
          cy="50"
          r="29"
          className="fill-none stroke-rosa/45"
          strokeWidth="0.5"
        />
        <g data-stamp-spin>
          <text className="fill-crema font-sans text-[7.4px] font-medium uppercase">
            <textPath
              href={`#stamp-${id}`}
              textLength={length}
              lengthAdjust="spacing"
            >
              {/* espacio fijo al final para que la unión no se pegue */}
              {`${brand.stamp.toUpperCase()}\u00a0`}
            </textPath>
          </text>
        </g>
        {/* Estrella de cuatro puntas, como las de sus publicaciones */}
        <path
          d="M50 37 C51.4 46 54 48.6 63 50 C54 51.4 51.4 54 50 63 C48.6 54 46 51.4 37 50 C46 48.6 48.6 46 50 37Z"
          className="fill-rosa"
        />
      </svg>
    </div>
  );
}
