"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

const ITEMS = [
  {
    image: "/domotica-iluminacion-ambiente-v1.webp",
    alt: "Living con pantalla integrada y audio distribuido",
    title: "Ver",
    description:
      "Activá una escena y la sala se prepara sola: bajan las cortinas, se enciende la pantalla.",
  },
  {
    image: "/domotica-hub-v1.webp",
    alt: "Panel de control domótico integrado a la pared",
    title: "Escuchar",
    description:
      "Audio distribuido por ambientes o en toda la casa, con un solo toque desde el celular.",
  },
  {
    image: "/domotica-videoportero-v1.webp",
    alt: "Videoportero inteligente con monitor interior",
    title: "Cuidar",
    description:
      "Notificaciones ante eventos de tu casa, para que estés al tanto estés donde estés.",
  },
  {
    image: "/domotica-iluminacion-switch-v1.webp",
    alt: "Panel de luces inteligente junto a la cocina",
    title: "Iluminar",
    description:
      "Escenas de iluminación a medida, sin recorrer la casa para apagar todo antes de salir.",
  },
  {
    image: "/domotica-termostato-v1.webp",
    alt: "Termostato inteligente en la pared",
    title: "Climatizar",
    description:
      "Programá la temperatura antes de llegar, ambiente por ambiente, desde el celular.",
  },
];

// Desktop: a pinned, scroll-driven sequence — the image and copy advance as
// you scroll through a tall section, instead of a static grid of cards.
// Mobile: a simpler stacked flow with scroll-reveal motion (no pin, to keep
// scroll length reasonable on small screens).
export function DomoticaPossibilities() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const idx = Math.min(ITEMS.length - 1, Math.max(0, Math.floor(p * ITEMS.length)));
    setActive(idx);
  });

  const item = ITEMS[active];

  return (
    <section
      ref={sectionRef}
      className="relative bg-wine-dark text-cream lg:h-[500vh]"
    >
      {/* fade in from the section above */}
      <div className="pointer-events-none absolute z-10 inset-x-0 top-0 h-24 bg-gradient-to-b from-cream-soft to-transparent" />

      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center overflow-hidden py-20 sm:py-28 lg:py-0">
        <div className="mx-auto max-w-[1400px] w-full px-5 sm:px-10 grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-brass-soft" />
              <span className="text-[0.8125rem] tracking-[0.3em] uppercase text-brass-soft font-semibold">
                Domótica para tu hogar
              </span>
            </div>
            <h2 className="font-serif italic text-[2.5rem] sm:text-6xl leading-[0.98] text-cream text-balance">
              Lo que tu casa puede hacer por vos
            </h2>

            {/* Mobile/tablet: full stacked list, each with its own reveal */}
            <div className="flex flex-col gap-10 mt-4 lg:hidden">
              {ITEMS.map((it, i) => (
                <motion.div
                  key={it.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-col gap-4"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={it.image}
                      alt={it.alt}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-wine-dark/80 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 text-[0.7rem] tracking-[0.14em] uppercase text-brass-soft font-semibold tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-serif italic text-2xl text-cream">{it.title}</h3>
                  <p className="text-base leading-relaxed text-border">{it.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Desktop: the active item's copy, swapped as you scroll */}
            <div className="hidden lg:block relative h-[180px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={item.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? {} : { opacity: 0, y: -16 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 flex flex-col gap-3"
                >
                  <span className="font-serif italic text-7xl leading-none text-brass-soft">
                    {String(active + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif italic text-4xl text-cream">{item.title}</h3>
                  <p className="text-[1.0625rem] leading-relaxed text-border max-w-md">
                    {item.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="hidden lg:flex gap-2 mt-2">
              {ITEMS.map((it, i) => (
                <span
                  key={it.title}
                  className={`h-[3px] flex-1 transition-colors duration-300 ${
                    i === active ? "bg-brass-soft" : "bg-cream/20"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="hidden lg:block relative aspect-[4/5] overflow-hidden">
            <AnimatePresence mode="sync">
              <motion.div
                key={item.image}
                initial={reduceMotion ? false : { opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? {} : { opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="40vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* fade out into the section below */}
      <div className="pointer-events-none absolute z-10 inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream-soft to-transparent" />
    </section>
  );
}
