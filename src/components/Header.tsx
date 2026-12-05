"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Button from "./Button";
import Logo from "./Logo";
import { nav, ui, contact } from "@/content/site";
import { EASE, requestQuote } from "@/lib/motion";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";

/**
 * Cabecera fija. Sobre el hero es transparente con texto crema;
 * al bajar aparece una barra papel translúcida con texto tinta.
 * En celular, "Menú" abre una capa de navegación accesible.
 */
export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setSolid(y > 48);
      // Hilo de progreso de lectura: solo transform (sin relayout).
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current)
        progress.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Sección actual: se marca en la navegación (aria-current).
  // Se observa una franja en el centro de la pantalla.
  useEffect(() => {
    const sections = nav
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => !!el);
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
          // De vuelta en el inicio (la primera sección quedó abajo): nada activo.
          else if (e.target === sections[0] && e.boundingClientRect.top > 0)
            setActive(null);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /** Cierra el menú. `restoreFocus` devuelve el foco al botón "Menú". */
  const close = useCallback((restoreFocus: boolean) => {
    setOpen(false);
    unlockScroll(); // síncrono: así el enlace elegido ya puede hacer scroll
    if (restoreFocus) menuButton.current?.focus({ preventScroll: true });
  }, []);

  const openMenu = () => {
    lockScroll();
    setOpen(true);
  };

  // Escape, trampa de foco y cierre si la pantalla crece a escritorio.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close(true);
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      // El botón "Cerrar" (fuera del panel) también es parte del ciclo de foco.
      // Mismo orden que el DOM: botón "Cerrar" primero, luego el panel.
      const items = [
        ...(menuButton.current ? [menuButton.current] : []),
        ...Array.from(
          panel.current.querySelectorAll<HTMLElement>(
            "a[href], button:not([disabled])",
          ),
        ),
      ];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (!items.includes(document.activeElement as HTMLElement)) {
        e.preventDefault();
        first.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 768px)");
    const onResize = () => mq.matches && close(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    // Primer elemento enfocado al abrir.
    requestAnimationFrame(() =>
      panel.current
        ?.querySelector<HTMLElement>("a[href]")
        ?.focus({ preventScroll: true }),
    );
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [open, close]);

  useEffect(() => () => unlockScroll(), []);

  const light = solid || open;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 ${light ? "" : "on-dark"}`}>
      <a
        href="#contenido"
        className="eyebrow absolute top-3 left-4 z-10 -translate-y-24 rounded-full bg-papel px-5 py-4 text-tinta focus-visible:translate-y-0"
      >
        {ui.skipLink}
      </a>

      <div className="relative z-20 mx-auto mt-3 max-w-[1400px] px-3 sm:px-5">
        <div className="relative flex h-16 items-center justify-between rounded-full pr-2 pl-4 sm:pr-3 sm:pl-6">
          <span
            aria-hidden
            className={`absolute inset-0 rounded-full bg-papel/85 shadow-[0_1px_0_rgb(43_21_20/0.06),0_12px_40px_-20px_rgb(43_21_20/0.35)] backdrop-blur-md transition-opacity duration-500 ease-leame ${
              light ? "opacity-100" : "opacity-0"
            }`}
          />
          {/* Progreso de lectura: un hilo rosa en la base de la barra */}
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-x-6 bottom-0 h-px overflow-hidden transition-opacity duration-500 ease-leame ${
              light && !open ? "opacity-100" : "opacity-0"
            }`}
          >
            <span
              ref={progress}
              className="absolute inset-0 origin-left scale-x-0 bg-rosa"
            />
          </span>
          <a
            href="#inicio"
            onClick={() => open && close(false)}
            className={`relative flex min-h-11 items-center transition-colors duration-300 ${light ? "text-vino" : "text-crema"}`}
          >
            <Logo />
            <span className="sr-only">, ir al inicio</span>
          </a>

          <nav aria-label="Principal" className="relative hidden md:block">
            <ul className="flex items-center gap-2 lg:gap-4">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={active === item.href ? "location" : undefined}
                    className={`group relative inline-flex min-h-11 items-center px-2 text-sm tracking-[0.04em] transition-colors duration-300 ${
                      light ? "text-tinta" : "text-crema"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute right-2 bottom-2 left-2 h-px bg-rosa transition-transform duration-300 ease-leame ${
                        active === item.href
                          ? "scale-x-100"
                          : "origin-right scale-x-0 group-hover:origin-left group-hover:scale-x-100"
                      }`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative flex items-center gap-1.5">
            <Button
              href="#chat"
              size="sm"
              tone={light ? "light" : "dark"}
              variant={light ? "solid" : "outline"}
              onClick={() => {
                if (open) close(false);
                requestQuote();
              }}
            >
              {ui.headerCta}
            </Button>
            <button
              ref={menuButton}
              type="button"
              aria-expanded={open}
              aria-controls="menu-movil"
              onClick={() => (open ? close(true) : openMenu())}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-[color,transform] duration-300 active:scale-[0.97] md:hidden ${
                light ? "text-tinta" : "text-crema"
              }`}
            >
              <span aria-hidden className="relative block h-2.5 w-4">
                {/* Las dos líneas se cruzan en una X moviendo solo transform
                    (antes saltaban de posición a mitad del giro). */}
                <span
                  className={`absolute top-1/2 left-0 h-px w-full bg-current transition-transform duration-300 ease-leame ${
                    open ? "rotate-45" : "-translate-y-[5px]"
                  }`}
                />
                <span
                  className={`absolute top-1/2 left-0 h-px w-full bg-current transition-transform duration-300 ease-leame ${
                    open ? "-rotate-45" : "translate-y-[5px]"
                  }`}
                />
              </span>
              {open ? ui.menuClose : ui.menuOpen}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            {/* Fondo: tocar fuera cierra */}
            <motion.div
              key="backdrop"
              aria-hidden
              onClick={() => close(true)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="fixed inset-0 z-0 bg-vino-profundo/55 backdrop-blur-[2px] md:hidden"
            />
            <motion.div
              key="panel"
              ref={panel}
              id="menu-movil"
              role="dialog"
              aria-modal="true"
              aria-label={ui.menuTitle}
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
              transition={{ duration: 0.45, ease: EASE }}
              className="absolute inset-x-3 top-[5.25rem] z-10 rounded-[22px] bg-papel px-6 pt-4 pb-6 text-tinta shadow-[0_30px_60px_-30px_rgb(0_0_0/0.6)] sm:inset-x-5 md:hidden"
            >
              <nav aria-label="Menú">
                <ul>
                  {nav.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.45,
                        ease: EASE,
                        delay: 0.05 + i * 0.05,
                      }}
                      className="border-b border-tinta/10 last:border-0"
                    >
                      <a
                        href={item.href}
                        onClick={() => close(false)}
                        className="flex min-h-14 items-center justify-between font-display text-[2rem] leading-none text-vino"
                      >
                        {item.label}
                        <span
                          aria-hidden
                          className="font-display text-base text-vino/60 italic"
                        >
                          {["I", "II", "III", "IV", "V"][i]}
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <p className="mt-5 flex items-center justify-between text-sm text-tinta/75">
                <span>{contact.city}</span>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-vino underline decoration-vino/30 underline-offset-4"
                >
                  @{contact.instagram}
                </a>
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
