/**
 * Portadas de las propuestas, dibujadas con tipografía y formas (sin
 * fotos): se ven nítidas en cualquier pantalla. Cuando haya fotos
 * originales en alta resolución, pueden volver a usarse imágenes.
 * Son decorativas: el nombre y la frase ya están en el pie de la tarjeta.
 */

export type CoverKey = "aurora" | "mora" | "leame";

const grain =
  "radial-gradient(120% 90% at 30% 20%, rgba(255,255,255,0.10), transparent 60%)";

function Aurora() {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center text-[#efe3d3]"
      style={{
        background: `${grain}, linear-gradient(180deg, #2a1810 0%, #4a2c1d 62%, #7a4a2c 100%)`,
      }}
    >
      {/* Amanecer: un sol que asoma detrás del nombre */}
      <svg
        aria-hidden
        viewBox="0 0 200 100"
        className="absolute bottom-0 left-1/2 w-[120%] -translate-x-1/2"
      >
        <defs>
          <radialGradient id="aurora-sun" cx="50%" cy="100%" r="60%">
            <stop offset="0" stopColor="#e6b27a" stopOpacity="0.55" />
            <stop offset="1" stopColor="#e6b27a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="200" height="100" fill="url(#aurora-sun)" />
        <path d="M40 100 A60 60 0 0 1 160 100" fill="none" stroke="#efe3d3" strokeOpacity="0.35" strokeWidth="0.4" />
        <path d="M60 100 A40 40 0 0 1 140 100" fill="none" stroke="#efe3d3" strokeOpacity="0.25" strokeWidth="0.4" />
      </svg>
      <p className="eyebrow absolute top-[8%] text-[#efe3d3]/70">It’s a (ritual).</p>
      <p className="relative font-display text-[clamp(3rem,6.2vw,5.4rem)] leading-none tracking-[0.01em]">
        AurorA
      </p>
      <p className="relative mt-4 font-display text-[clamp(1rem,1.4vw,1.25rem)] italic text-[#efe3d3]/85">
        Transcend your ritual.
      </p>
      <p className="eyebrow absolute bottom-[7%] text-[#efe3d3]/70">La hora dorada</p>
    </div>
  );
}

function Mora() {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center text-[#5d6b3a]"
      style={{
        background: `${grain}, linear-gradient(180deg, #f3efe4 0%, #e9e4d3 100%)`,
      }}
    >
      {/* Tazón de matcha visto desde arriba */}
      <svg aria-hidden viewBox="0 0 100 100" className="absolute w-[78%]">
        <circle cx="50" cy="50" r="46" fill="#a9b685" fillOpacity="0.35" />
        <circle cx="50" cy="50" r="36" fill="#8f9e62" fillOpacity="0.55" />
        <circle cx="50" cy="50" r="46" fill="none" stroke="#5d6b3a" strokeOpacity="0.35" strokeWidth="0.3" />
      </svg>
      <p className="eyebrow absolute top-[8%] text-[#5d6b3a]/80">Ceremonial grade matcha</p>
      <p className="relative font-display text-[clamp(3rem,6.2vw,5.4rem)] leading-none tracking-[0.06em] text-[#f6f2e8]">
        MŌRA
      </p>
      <p className="eyebrow relative mt-3 tracking-[0.5em] text-[#f6f2e8]">Matcha</p>
      <p className="absolute bottom-[7%] font-display text-[clamp(1rem,1.4vw,1.25rem)] italic">
        A new kind of matcha ritual.
      </p>
    </div>
  );
}

function Leame() {
  const card =
    "absolute flex h-[17%] w-[44%] flex-col items-center justify-center rounded-[2px] bg-[#241010] shadow-[0_10px_24px_rgba(0,0,0,0.35)]";
  return (
    <div
      className="absolute inset-0 text-[#e9d7cf]"
      style={{
        background: `${grain}, linear-gradient(180deg, #3a1213 0%, #4a1a1c 55%, #2a0d0e 100%)`,
      }}
    >
      {/* Pliegues de terciopelo */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "repeating-linear-gradient(90deg, rgba(0,0,0,0.0) 0 22px, rgba(0,0,0,0.25) 30px, rgba(0,0,0,0) 38px)",
        }}
      />
      <p className="absolute top-[9%] left-[9%] font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.02] tracking-[0.04em] uppercase">
        Ideas
        <br />
        speak
        <br />
        louder
        <br />
        here.
      </p>
      <div className="absolute top-[48%] left-[9%]">
        <p className="font-display text-sm tracking-[0.35em]">LÉAME</p>
        <p className="font-script text-base text-[#d6a59f]">Creative Studio</p>
      </div>
      {[
        "right-[8%] bottom-[30%] rotate-[-12deg]",
        "right-[22%] bottom-[12%] rotate-[8deg]",
        "left-[6%] bottom-[5%] rotate-[-4deg]",
      ].map((pos) => (
        <div key={pos} aria-hidden className={`${card} ${pos}`}>
          <span className="font-display text-[clamp(0.8rem,1.1vw,1rem)] tracking-[0.3em]">LÉAME</span>
          <span className="font-script text-[clamp(0.65rem,0.9vw,0.85rem)] text-[#d6a59f]">
            Creative Studio
          </span>
        </div>
      ))}
    </div>
  );
}

export default function ProposalCover({ cover }: { cover: CoverKey }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 transition-transform duration-[1.2s] ease-leame group-hover:scale-[1.04]"
    >
      {cover === "aurora" ? <Aurora /> : cover === "mora" ? <Mora /> : <Leame />}
    </div>
  );
}
