"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  chat,
  contact,
  services,
  type ChatIntent,
  type ChatReply,
} from "@/content/site";
import { EASE, QUOTE_EVENT } from "@/lib/motion";
import { keywordScore, matchesKeyword, normalize, words } from "@/lib/text";

type BotMsg = ChatReply & {
  id: number;
  from: "bot";
  summary?: string;
  /** Botón que empieza la cotización (con el servicio ya elegido, si lo hay). */
  action?: { label: string; service?: string };
  /** "Pregunta 2 de 4" sobre la pregunta de la cotización. */
  progress?: string;
};
type UserMsg = { id: number; from: "user"; text: string };
type Msg = BotMsg | UserMsg;
type BotContent = Omit<BotMsg, "id" | "from">;

type Mode =
  | { kind: "idle" }
  /** Cotización terminada: el resumen está a la vista. */
  | { kind: "done" }
  | {
      kind: "quote";
      step: number;
      answers: Record<string, string>;
      /** Preguntas ya hechas, en orden (para "Corregir la anterior"). */
      asked: number[];
      /** Cuántas preguntas tiene esta cotización. */
      total: number;
      /** Alguien pidió cotizar otra vez a medio flujo: esperamos Sí / Seguir. */
      confirmRestart?: { service?: string };
      /** Dijo "no quiero cotizar": esperamos Salir / Seguir. */
      confirmExit?: boolean;
    };

type Chip = {
  key: string;
  label: string;
  onSelect: () => void;
  subtle?: boolean;
  primary?: boolean;
};

const steps = chat.quote.steps;
const intents = chat.intents as ChatIntent[];
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function nextStep(answers: Record<string, string>, from: number) {
  for (let i = from; i < steps.length; i++)
    if (!answers[steps[i].key]) return i;
  return -1;
}

function buildSummary(answers: Record<string, string>) {
  return [
    chat.quote.summaryHeader,
    "",
    ...steps.map((s) => `• ${s.label}: ${answers[s.key] ?? "—"}`),
  ].join("\n");
}

/** Botones rápidos visibles y su orden (el orden de `intents` es para las
 *  palabras clave). "Cotizar" va primero y resaltado: es la acción principal. */
const quickOrder = ["cotizar", "servicios", "proceso", "tiempos", "contacto"];

/** "cuánto cuesta un logo" → Branding. */
function inferService(n: string) {
  for (const [service, words] of Object.entries(chat.quote.serviceKeywords))
    if (words.some((w) => matchesKeyword(n, w))) return service;
  return undefined;
}

/** La respuesta que mejor encaja con el mensaje (o ninguna). */
function findIntent(n: string) {
  const tokens = words(n);
  let best: ChatIntent | undefined;
  let bestScore = 0;
  for (const it of intents) {
    const score =
      it.keywords.reduce((s, k) => s + keywordScore(n, tokens, k), 0) *
      (it.weight ?? 1);
    if (score > bestScore) {
      best = it;
      bestScore = score;
    }
  }
  return best;
}

/** Con signo de interrogación, es pregunta (no respuesta). */
const isQuestion = (raw: string) => /[?¿]/.test(raw);

/** "logo" → Branding; "Social media" escrito a mano → Social media. */
function serviceAnswer(text: string, n: string) {
  const step = steps.find((s) => s.key === "servicio");
  const options = (step as { options?: string[] } | undefined)?.options ?? [];
  return (
    options.find((o) => normalize(o) === n) ?? inferService(n) ?? text
  );
}

/** Respuesta + botón de cotizar si la respuesta lo trae. */
function replyContent(reply: ChatReply): BotContent {
  const { quoteCta, ...rest } = reply;
  return quoteCta ? { ...rest, action: { label: quoteCta } } : rest;
}

/** "¿Qué incluye branding?" → solo ese servicio, con su botón de cotizar. */
function serviceDetail(title: string): BotContent | undefined {
  const s = services.find((x) => x.title === title);
  if (!s) return undefined;
  return {
    text: `${s.title}: ${s.description}`,
    list: s.includes,
    action: { label: chat.serviceDetail(s.title), service: s.title },
  };
}

const progressFor = (asked: number, total: number) =>
  chat.quote.progress(asked, total);
const order = (id: string) => {
  const i = quickOrder.indexOf(id);
  return i === -1 ? 99 : i;
};

export default function Chat() {
  const reduce = useReducedMotion();
  const [messages, setMessages] = useState<Msg[]>([
    { id: 0, from: "bot", text: chat.greeting },
  ]);
  const [typing, setTyping] = useState(false);
  const [mode, setModeState] = useState<Mode>({ kind: "idle" });
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState<number | null>(null);

  const modeRef = useRef<Mode>(mode);
  const idRef = useRef(1);
  const queue = useRef<Promise<void>>(Promise.resolve());
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const alive = useRef(true);
  /** Mensajes seguidos sin entender: al segundo se ofrece el DM. */
  const misses = useRef(0);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  const setMode = (m: Mode) => {
    modeRef.current = m;
    setModeState(m);
  };

  /** Lleva el foco al campo de texto sin mover la página. */
  const focusInput = () => inputRef.current?.focus({ preventScroll: true });

  const push = useCallback((m: Omit<BotMsg, "id"> | Omit<UserMsg, "id">) => {
    const id = idRef.current++;
    setMessages((prev) => [...prev, { ...m, id } as Msg]);
  }, []);

  /** Respuesta del bot con indicador de "escribiendo". Se encolan en orden. */
  const botSay = useCallback(
    (content: BotContent) => {
      queue.current = queue.current.then(async () => {
        if (!alive.current) return;
        setTyping(true);
        // Breve: es un asistente de respuestas preparadas, no hace falta fingir que piensa.
        await wait(reduce ? 150 : 260 + Math.min(content.text.length, 140));
        if (!alive.current) return;
        setTyping(false);
        push({ from: "bot", ...content });
        await wait(reduce ? 50 : 120);
      });
    },
    [push, reduce],
  );

  const startQuote = useCallback(
    (service?: string) => {
      const answers: Record<string, string> = service
        ? { servicio: service }
        : {};
      const first = nextStep(answers, 0);
      const total = steps.length - Object.keys(answers).length;
      setMode({ kind: "quote", step: first, answers, asked: [first], total });
      botSay({
        text: service ? chat.quote.startWithService(service) : chat.quote.start,
      });
      botSay({ text: steps[first].question, progress: progressFor(1, total) });
    },
    [botSay],
  );

  /** Pedir cotización: si ya hay una a medias, preguntar antes de reiniciar. */
  const requestQuoteFlow = useCallback(
    (service?: string) => {
      const m = modeRef.current;
      if (m.kind === "quote") {
        if (m.confirmRestart) return; // ya estamos preguntando
        setMode({ ...m, confirmRestart: { service } });
        botSay({ text: chat.quote.restartQuestion });
        return;
      }
      startQuote(service);
    },
    [botSay, startQuote],
  );

  const answerIntent = useCallback(
    (intent: ChatIntent, service?: string) => {
      if (intent.action === "quote") requestQuoteFlow(service);
      else if (intent.reply) botSay(replyContent(intent.reply));
    },
    [botSay, requestQuoteFlow],
  );

  /** Texto libre fuera de la cotización. */
  const answerFree = useCallback(
    (n: string) => {
      const intent = findIntent(n);
      if (!intent) {
        misses.current += 1;
        botSay(
          misses.current >= 2
            ? { text: chat.fallback.again, links: chat.fallback.againLinks }
            : { text: chat.fallback.text, action: { label: chat.fallback.cta } },
        );
        return;
      }
      misses.current = 0;
      const service = inferService(n);
      // Un servicio en concreto, sin pedir la lista completa.
      if (
        intent.id === "servicios" &&
        service &&
        !matchesKeyword(n, "servicios")
      ) {
        const detail = serviceDetail(service);
        if (detail) return botSay(detail);
      }
      // "¿Cuánto cuesta?": se explica y se ofrece el botón; el cuestionario
      // empieza solo si la persona lo pide.
      if (
        intent.action === "quote" &&
        chat.quote.priceKeywords.some((k) => matchesKeyword(n, k))
      )
        return botSay({
          text: chat.quote.priceNote,
          action: { label: chat.quote.priceCta(service), service },
        });
      answerIntent(intent, service);
    },
    [answerIntent, botSay],
  );

  /** Texto libre o botón de opción. */
  const handleText = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text) return;
      push({ from: "user", text });
      const n = normalize(text);
      const m = modeRef.current;

      if (m.kind === "quote") {
        if (chat.quote.cancelKeywords.some((k) => matchesKeyword(n, k))) {
          setMode({ kind: "idle" });
          botSay({ text: chat.quote.cancelled });
          return;
        }
        const step = steps[m.step];
        const reask = () =>
          botSay({
            text: step.question,
            progress: progressFor(m.asked.length, m.total),
          });
        // "No quiero cotizar": no es respuesta; se ofrece salir.
        if (chat.quote.declineKeywords.some((k) => matchesKeyword(n, k))) {
          setMode({ ...m, confirmRestart: undefined, confirmExit: true });
          botSay({ text: chat.quote.exitQuestion });
          return;
        }
        // Una pregunta a media cotización ("¿cuánto tardan?"): se responde
        // y se retoma la pregunta pendiente, sin guardarla como respuesta.
        if (isQuestion(text)) {
          const intent = findIntent(n);
          if (intent?.reply && (intent.weight ?? 1) >= 1) {
            const { quoteCta: _skip, ...reply } = intent.reply;
            void _skip;
            botSay(reply);
          } else {
            botSay({ text: chat.quote.unknownInQuote });
          }
          if (m.confirmExit || m.confirmRestart)
            setMode({ ...m, confirmExit: undefined, confirmRestart: undefined });
          botSay({ text: chat.quote.resumeAfterQuestion });
          reask();
          return;
        }
        if (words(n).join("").length < 2) {
          botSay({ text: chat.quote.tooShort });
          return;
        }
        // Si había una pregunta de reinicio pendiente, escribir cuenta como "seguir".
        const value = step.key === "servicio" ? serviceAnswer(text, n) : text;
        const answers = { ...m.answers, [step.key]: value };
        const next = nextStep(answers, m.step + 1);
        if (next === -1) {
          // El resumen trae sus acciones (enviar, copiar) al final del mensaje.
          setMode({ kind: "done" });
          botSay({
            text: chat.quote.summaryIntro,
            summary: buildSummary(answers),
          });
        } else {
          const asked = [...m.asked, next];
          setMode({
            kind: "quote",
            step: next,
            answers,
            asked,
            total: m.total,
          });
          botSay({
            text: steps[next].question,
            progress: progressFor(asked.length, m.total),
          });
        }
        return;
      }

      answerFree(n);
    },
    [answerFree, botSay, push],
  );

  const onFallbackAction = (label: string, service?: string) => {
    push({ from: "user", text: label });
    requestQuoteFlow(service);
    focusInput();
  };

  /** Quita la última respuesta y vuelve a hacer esa pregunta. */
  const goBack = () => {
    const m = modeRef.current;
    if (m.kind !== "quote" || m.asked.length < 2) return;
    const asked = m.asked.slice(0, -1);
    const prev = asked[asked.length - 1];
    const answers = { ...m.answers };
    delete answers[steps[prev].key];
    push({ from: "user", text: chat.quote.backLabel });
    setMode({ kind: "quote", step: prev, answers, asked, total: m.total });
    botSay({
      text: steps[prev].question,
      progress: progressFor(asked.length, m.total),
    });
  };

  // Botones "Pedir cotización" / "Cotizar" del resto de la página.
  useEffect(() => {
    const onQuote = (e: Event) => {
      const service = (e as CustomEvent<{ service?: string }>).detail?.service;
      const m = modeRef.current;
      // Con una cotización a medias no se reinicia: se lleva al chat y se pregunta.
      if (m.kind === "quote") {
        requestQuoteFlow(service);
        return;
      }
      push({ from: "user", text: chat.quote.userQuoteMessage(service) });
      startQuote(service);
    };
    window.addEventListener(QUOTE_EVENT, onQuote);
    return () => window.removeEventListener(QUOTE_EVENT, onQuote);
  }, [push, startQuote, requestQuoteFlow]);

  // Mantener lo último a la vista (solo dentro del panel, nunca la página).
  // Con el resumen, se muestra desde su inicio: así se ven el resumen y,
  // debajo, los botones para enviarlo.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = logRef.current;
    if (!el) return;
    const last = messages[messages.length - 1];
    const summary =
      last && last.from === "bot" && last.summary
        ? el.querySelector<HTMLElement>(`[data-msg="${last.id}"]`)
        : null;
    el.scrollTo({
      top: summary ? summary.offsetTop - 16 : el.scrollHeight,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [messages, typing, mode, reduce]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleText(input);
    setInput("");
  };

  const copy = async (id: number, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(id);
    setTimeout(
      () => alive.current && setCopied((c) => (c === id ? null : c)),
      2600,
    );
  };

  /* ── Botones rápidos según el momento de la conversación ── */
  const quickChips: Chip[] = intents
    .filter((it) => it.label && quickOrder.includes(it.id))
    .sort((a, b) => order(a.id) - order(b.id))
    .map((it) => ({
      key: it.id,
      label: it.label!,
      primary: it.action === "quote",
      onSelect: () => {
        push({ from: "user", text: it.label! });
        answerIntent(it);
      },
    }));

  const chips: Chip[] = (() => {
    if (mode.kind === "quote" && mode.confirmExit) {
      return [
        {
          key: "exit-yes",
          label: chat.quote.exitYes,
          onSelect: () => {
            push({ from: "user", text: chat.quote.exitYes });
            setMode({ kind: "idle" });
            botSay({ text: chat.quote.cancelled });
          },
        },
        {
          key: "exit-no",
          label: chat.quote.restartNo,
          subtle: true,
          onSelect: () => {
            const m = modeRef.current;
            if (m.kind !== "quote") return;
            push({ from: "user", text: chat.quote.restartNo });
            setMode({ ...m, confirmExit: undefined });
            botSay({
              text: `${chat.quote.resumeText} ${steps[m.step].question}`,
              progress: progressFor(m.asked.length, m.total),
            });
          },
        },
      ];
    }
    if (mode.kind === "quote" && mode.confirmRestart) {
      const service = mode.confirmRestart.service;
      return [
        {
          key: "restart-yes",
          label: chat.quote.restartYes,
          onSelect: () => {
            push({ from: "user", text: chat.quote.restartYes });
            startQuote(service);
          },
        },
        {
          key: "restart-no",
          label: chat.quote.restartNo,
          subtle: true,
          onSelect: () => {
            const m = modeRef.current;
            if (m.kind !== "quote") return;
            push({ from: "user", text: chat.quote.restartNo });
            setMode({ ...m, confirmRestart: undefined });
            botSay({
              text: `${chat.quote.resumeText} ${steps[m.step].question}`,
              progress: progressFor(m.asked.length, m.total),
            });
          },
        },
      ];
    }
    if (mode.kind === "quote") {
      const step = steps[mode.step];
      const options = "options" in step ? (step.options as string[]) : [];
      return [
        ...options.map((opt) => ({
          key: opt,
          label: opt,
          onSelect: () => handleText(opt),
        })),
        ...(mode.asked.length > 1
          ? [
              {
                key: "back",
                label: chat.quote.backLabel,
                subtle: true,
                onSelect: goBack,
              },
            ]
          : []),
        {
          key: "cancel",
          label: chat.quote.cancelLabel,
          subtle: true,
          onSelect: () => handleText(chat.quote.cancelLabel),
        },
      ];
    }
    if (mode.kind === "done") {
      return [
        {
          key: "restart",
          label: chat.quote.restartLabel,
          subtle: true,
          onSelect: () => {
            push({ from: "user", text: chat.quote.restartLabel });
            startQuote();
          },
        },
        // Después del resumen siguen a mano las demás dudas.
        ...quickChips.filter((c) => c.key !== "cotizar"),
      ];
    }
    return quickChips;
  })();

  const quoteStep = mode.kind === "quote" ? steps[mode.step] : null;
  const enter = reduce ? false : { opacity: 0, y: 12, scale: 0.98 };

  return (
    <div className="on-light flex flex-col overflow-hidden rounded-[22px] bg-papel text-tinta shadow-[0_40px_80px_-40px_rgb(0_0_0/0.55)]">
      {/* Cabecera del panel */}
      <div className="flex items-center gap-3 border-b border-tinta/10 px-5 py-4 sm:px-6">
        <span
          aria-hidden
          className="grid size-10 place-items-center rounded-full bg-vino font-display text-lg text-rosa italic"
        >
          L
        </span>
        <div className="leading-tight">
          <p className="text-[0.95rem] font-medium">{chat.assistantName}</p>
          <p className="flex items-center gap-1.5 text-xs text-tinta/70">
            <span aria-hidden className="size-1.5 rounded-full bg-vino/60" />
            {chat.status}
          </p>
        </div>
      </div>

      {/* Conversación: crece con los mensajes hasta un máximo y luego se desplaza */}
      <div
        ref={logRef}
        data-lenis-prevent
        className="max-h-[min(60svh,520px)] min-h-[240px] overflow-y-auto overscroll-contain px-4 py-6 sm:px-6"
      >
        <div
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          aria-label="Conversación con LÉAME"
        >
          <ol className="flex flex-col gap-3">
            {messages.map((m) => (
              <motion.li
                key={m.id}
                data-msg={m.id}
                initial={m.id === 0 ? false : enter}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45, ease: EASE }}
                className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
              >
                {m.from === "user" ? (
                  <p className="max-w-[85%] rounded-2xl rounded-tr-md bg-vino px-4 py-2.5 text-[0.95rem] leading-relaxed text-crema">
                    <span className="sr-only">Tú: </span>
                    {m.text}
                  </p>
                ) : (
                  <div
                    className={`rounded-2xl rounded-tl-md bg-crema px-4 py-3 text-[0.95rem] leading-relaxed ${
                      m.summary ? "w-full max-w-[94%]" : "max-w-[85%]"
                    }`}
                  >
                    <span className="sr-only">LÉAME: </span>
                    {m.progress && (
                      <p className="eyebrow mb-1.5 text-[0.68rem] text-vino/80">
                        {m.progress}
                      </p>
                    )}
                    <p>{m.text}</p>
                    {m.list && (
                      <ul className="mt-2 space-y-1.5">
                        {m.list.map((item) => (
                          <li key={item} className="flex gap-2">
                            <span
                              aria-hidden
                              className="mt-[0.6em] size-1 shrink-0 rounded-full bg-vino/60"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {m.links && (
                      <p className="mt-1 flex flex-wrap gap-x-4">
                        {m.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            {...(l.href.startsWith("http")
                              ? { target: "_blank", rel: "noopener noreferrer" }
                              : {})}
                            className="inline-flex min-h-11 items-center font-medium text-vino underline decoration-vino/30 underline-offset-4 transition-colors hover:decoration-vino"
                          >
                            {l.label}
                          </a>
                        ))}
                      </p>
                    )}
                    {m.action && (
                      <button
                        type="button"
                        onClick={() =>
                          onFallbackAction(m.action!.label, m.action!.service)
                        }
                        className="mt-3 min-h-11 rounded-full bg-vino px-5 text-sm font-medium text-crema transition-transform duration-200 ease-leame active:scale-[0.97]"
                      >
                        {m.action.label}
                      </button>
                    )}
                    {m.summary && (
                      <div className="mt-3">
                        <pre className="rounded-xl border border-tinta/10 bg-papel p-4 font-sans text-sm leading-relaxed whitespace-pre-wrap text-tinta">
                          {m.summary}
                        </pre>
                        <p className="mt-3 text-sm leading-relaxed text-tinta/80">
                          {chat.quote.sendHint}
                        </p>
                        {/* Acciones al final: es lo último que se ve. */}
                        <div className="mt-3 flex flex-wrap gap-2">
                          {/* Copia el resumen y abre la conversación en Instagram. */}
                          <a
                            href={contact.instagramDm}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => copy(m.id, m.summary!)}
                            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-vino px-5 text-sm font-medium text-crema transition-transform duration-150 ease-leame active:scale-[0.97]"
                          >
                            {chat.quote.dmLabel}
                            <svg
                              aria-hidden
                              viewBox="0 0 12 12"
                              className="size-3"
                            >
                              <path
                                d="M3 9l6-6M4.5 3H9v4.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.3"
                              />
                            </svg>
                          </a>
                          {contact.emailReady && (
                            <a
                              href={`mailto:${contact.email}?subject=${encodeURIComponent("Cotización")}&body=${encodeURIComponent(m.summary)}`}
                              className="inline-flex min-h-11 items-center rounded-full border border-vino/35 px-5 text-sm font-medium text-vino transition-[transform,border-color] duration-150 ease-leame hover:border-vino active:scale-[0.97]"
                            >
                              {chat.quote.emailLabel}
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => copy(m.id, m.summary!)}
                            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-vino/35 px-5 text-sm font-medium text-vino transition-[transform,border-color] duration-150 ease-leame hover:border-vino active:scale-[0.97]"
                          >
                            <svg
                              aria-hidden
                              viewBox="0 0 16 16"
                              className="size-3.5"
                            >
                              {copied === m.id ? (
                                <path
                                  d="M3 8.5l3 3 7-7"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.6"
                                />
                              ) : (
                                <>
                                  <rect
                                    x="5"
                                    y="5"
                                    width="8.5"
                                    height="8.5"
                                    rx="1.5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.3"
                                  />
                                  <path
                                    d="M3 10.5V3.8C3 3.3 3.3 3 3.8 3h6.7"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.3"
                                  />
                                </>
                              )}
                            </svg>
                            {copied === m.id
                              ? chat.quote.copiedLabel
                              : chat.quote.copyLabel}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.li>
            ))}
          </ol>
        </div>

        <AnimatePresence>
          {typing && (
            <motion.div
              key="typing"
              aria-hidden
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.3, ease: EASE }}
              className="mt-3 inline-flex items-center gap-1.5 rounded-2xl rounded-tl-md bg-crema px-4 py-3.5"
              title={chat.typingLabel}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="size-1.5 animate-typing rounded-full bg-vino"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Respuestas rápidas, dentro de la conversación y bajo el último mensaje */}
        <div
          role="group"
          aria-label="Respuestas rápidas"
          className={`mt-4 flex flex-wrap gap-2 transition-opacity duration-300 ${typing ? "opacity-60" : ""}`}
        >
          {chips.map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => {
                // El botón va a desaparecer: el foco pasa al campo de texto, sin mover la página.
                focusInput();
                c.onSelect();
              }}
              className={`min-h-11 rounded-full border px-4 text-sm transition-[transform,background-color,border-color] duration-150 ease-leame active:scale-[0.97] ${
                c.primary
                  ? "border-vino bg-vino font-medium text-crema hover:bg-vino-profundo"
                  : c.subtle
                    ? "border-tinta/15 text-tinta/80 hover:border-tinta/40 hover:text-tinta"
                    : "border-vino/25 text-vino hover:border-vino/60 hover:bg-crema"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {typing ? chat.typingLabel : ""}
        {copied !== null ? chat.quote.copiedLabel : ""}
      </p>

      {/* Texto libre */}
      <form
        onSubmit={onSubmit}
        className="flex items-center gap-2 border-t border-tinta/10 px-4 pt-4 pb-4 sm:px-6 sm:pb-5"
      >
        <label htmlFor="chat-input" className="sr-only">
          {quoteStep ? quoteStep.question : chat.inputLabel}
        </label>
        <input
          ref={inputRef}
          id="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            quoteStep ? chat.quote.answerPlaceholder : chat.inputPlaceholder
          }
          autoComplete="off"
          enterKeyHint="send"
          maxLength={400}
          className="min-h-12 w-full min-w-0 rounded-full border border-tinta/20 bg-papel px-5 text-base text-tinta placeholder:text-tinta/65 focus-visible:border-vino focus-visible:outline-2 focus-visible:outline-offset-2"
        />
        <button
          type="submit"
          aria-label={chat.sendLabel}
          className="grid size-12 shrink-0 place-items-center rounded-full bg-vino text-crema transition-transform duration-200 ease-leame active:scale-[0.97] disabled:opacity-50"
          disabled={!input.trim()}
        >
          <svg aria-hidden viewBox="0 0 20 20" className="size-4">
            <path
              d="M3 10h13M11 5l5 5-5 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </svg>
        </button>
      </form>
    </div>
  );
}
