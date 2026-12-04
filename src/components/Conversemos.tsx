"use client";

import { useRef } from "react";
import Chat from "./chat/Chat";
import RevealText from "./RevealText";
import SectionLabel from "./SectionLabel";
import WriteOn from "./WriteOn";
import Handset from "./Handset";
import { useScrollReveal } from "./useScrollReveal";
import { chatSection } from "@/content/site";

export default function Conversemos() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref);

  return (
    <section
      ref={ref}
      id="conversemos"
      aria-labelledby="conversemos-title"
      data-tone-section
      className="on-dark relative z-[1] flex min-h-svh flex-col justify-center overflow-hidden bg-vino-profundo py-28 text-crema md:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[20vw] -bottom-[30vw] aspect-square w-[60vw] min-w-[420px] rounded-full border border-rosa/15"
      >
        {/* Punto que recorre el anillo (al revés que el del inicio) */}
        <span className="orbit-slow absolute inset-0 [animation-direction:reverse]">
          <span className="absolute top-0 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rosa/70" />
        </span>
      </div>
      {/* Auricular colgando: en escritorio entre el título y el chat,
          en celular a la derecha del título. */}
      <Handset
        cord={130}
        width={44}
        label={chatSection.handset}
        className="right-6 sm:right-10 lg:hidden"
      />
      <Handset
        cord={300}
        width={50}
        label={chatSection.handset}
        className="left-[calc(50%-50px)] hidden lg:block"
      />
      <div className="relative mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-12">
        <div className="lg:col-span-5">
          <SectionLabel
            index="III"
            label={chatSection.label}
            className="text-rosa"
          />
          <RevealText
            id="conversemos-title"
            text={chatSection.title}
            className="mt-6 font-display text-[clamp(2.8rem,7vw,6.2rem)] leading-[1] font-normal tracking-[-0.015em]"
          />
          <p className="mt-4 font-script text-[clamp(1.8rem,3vw,2.4rem)] leading-none text-rosa">
            <WriteOn>{chatSection.script}</WriteOn>
          </p>
          <p
            data-reveal
            className="mt-8 max-w-md leading-relaxed text-crema/85"
          >
            {chatSection.intro}
          </p>
          <p
            data-reveal
            className="mt-6 max-w-md text-sm leading-relaxed text-crema/70"
          >
            {chatSection.note}
          </p>
        </div>
        <div data-reveal className="lg:col-span-6 lg:col-start-7">
          <Chat />
        </div>
      </div>
    </section>
  );
}
