"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion, type PanInfo } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

// Domótica first, then the other lines, on loop. Swipeable, and the bottom
// strip keeps all 4 line names visible/clickable so it's clear Cumbre also
// does equipment for homes and offices, not just domótica.
const SLIDES = [
  {
    image: "/hero-smart-living-v1.webp",
    alt: "Living inteligente con panel de control integrado",
    eyebrow: "Domótica para tu hogar",
    title: "Convertimos tu casa en un hogar inteligente",
    subtitle:
      "Automatización, climatización y equipamiento tecnológico integrado — proyectamos e instalamos de punta a punta.",
    primaryCta: { label: "Empezá tu proyecto", href: "/simulador" },
    secondaryCta: { label: "Ver antes y después", href: "#proyectos" },
    lineLabel: "Domótica",
    lineSub: "Casas inteligentes",
  },
  {
    image: "/hero-domotica-oven-v1.webp",
    alt: "Panel táctil de horno inteligente con recetas integradas",
    eyebrow: "Cumbre Home",
    title: "Equipamiento para tu hogar y tu oficina",
    subtitle:
      "Hornos, anafes, heladeras, climatización, lavado y TV de Samsung, TCL y Longvie, con garantía oficial y entrega en todo el país.",
    primaryCta: { label: "Ver catálogo", href: "/cumbre-home" },
    secondaryCta: { label: "Explorar productos", href: "/productos" },
    lineLabel: "Equipamiento",
    lineSub: "Hogares y oficinas",
  },
  {
    image: "/hero-domotica-fence-v1.webp",
    alt: "Cerco perimetral inteligente en un desarrollo",
    eyebrow: "Para arquitectos, constructoras y desarrolladores",
    title: "La tecnología de cada unidad, prevista desde el plano",
    subtitle:
      "Nos integramos al equipo de obra desde el plano eléctrico hasta la entrega, para que cada unidad salga con la tecnología ya prevista.",
    primaryCta: { label: "Contanos tu proyecto", href: "/cumbre-constructoras#contacto" },
    secondaryCta: { label: "Cómo trabajamos", href: "/cumbre-constructoras#etapas" },
    lineLabel: "Constructoras",
    lineSub: "Obras y desarrollos",
  },
  {
    image: "/empresas-sala-reunion-pantalla-v1.webp",
    alt: "Sala de reunión equipada con pantalla y panel de control",
    eyebrow: "Cumbre Empresas",
    title: "Tu oficina también debería ser inteligente",
    subtitle:
      "Salas de reunión que funcionan con un toque, control de acceso, seguridad y climatización. Un solo interlocutor para todo el equipamiento.",
    primaryCta: { label: "Pedí un relevamiento", href: "/empresas#contacto" },
    secondaryCta: { label: "Ver soluciones", href: "/empresas#soluciones" },
    lineLabel: "Empresas",
    lineSub: "Oficinas y locales",
  },
];

const SLIDE_DURATION = 7000;
const SWIPE_THRESHOLD = 60;

export function Hero() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % SLIDES.length);
  }, []);
  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const id = setInterval(next, SLIDE_DURATION);
    return () => clearInterval(id);
  }, [next, index]);

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -SWIPE_THRESHOLD) next();
    else if (info.offset.x > SWIPE_THRESHOLD) prev();
  }

  const slide = SLIDES[index];

  return (
    <section
      id="top"
      className="relative flex flex-col bg-wine-dark overflow-hidden min-h-[640px]"
    >
      <motion.div
        className="relative flex-1 flex items-end min-h-[500px] h-[76vh] max-h-[740px] cursor-grab active:cursor-grabbing touch-pan-y select-none"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.15}
        onDragEnd={handleDragEnd}
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={slide.image}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0 overflow-hidden"
          >
            <motion.div
              initial={{ scale: 1 }}
              animate={{ scale: reduceMotion ? 1 : 1.06 }}
              transition={{ duration: SLIDE_DURATION / 1000, ease: "linear" }}
              className="absolute inset-0"
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority
                sizes="100vw"
                className="object-cover pointer-events-none"
                draggable={false}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <div className="relative w-full mx-auto max-w-6xl px-5 sm:px-8 pb-5 sm:pb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="bg-cream max-w-[600px] p-7 sm:p-12 flex flex-col gap-5"
            >
              <p className="text-[0.8125rem] tracking-[0.16em] uppercase text-ink-soft font-semibold">
                {slide.eyebrow}
              </p>
              <h1 className="font-serif text-[2.4rem] sm:text-5xl lg:text-[4rem] leading-[1.03] tracking-[-0.015em] text-wine text-balance">
                {slide.title}
              </h1>
              <p className="text-[1.0625rem] leading-relaxed text-ink-soft text-pretty">
                {slide.subtitle}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href={slide.primaryCta.href}
                  className="bg-wine text-cream-soft hover:bg-wine-dark transition-colors text-[0.9375rem] font-semibold px-6 py-4 whitespace-nowrap"
                >
                  {slide.primaryCta.label}
                </Link>
                <Link
                  href={slide.secondaryCta.href}
                  className="border border-wine text-wine hover:bg-wine hover:text-cream-soft transition-colors text-[0.9375rem] font-semibold px-6 py-[0.9375rem] whitespace-nowrap"
                >
                  {slide.secondaryCta.label}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      <div className="relative shrink-0 border-t border-cream/10">
        <div className="flex">
          {SLIDES.map((s, i) => (
            <div
              key={s.lineLabel}
              className="h-[3px] flex-1 bg-cream/15 overflow-hidden"
            >
              {i < index ? (
                <div className="h-full bg-cream origin-left" style={{ transform: "scaleX(1)" }} />
              ) : i > index ? (
                <div className="h-full bg-cream origin-left" style={{ transform: "scaleX(0)" }} />
              ) : (
                <motion.div
                  key={index}
                  className="h-full bg-cream origin-left"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: reduceMotion ? 0 : SLIDE_DURATION / 1000,
                    ease: "linear",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 mx-auto max-w-6xl px-5 sm:px-8">
          {SLIDES.map((s, i) => {
            const active = i === index;
            return (
              <button
                key={s.lineLabel}
                onClick={() => setIndex(i)}
                className="text-left py-5 sm:py-6 pr-4 border-r border-cream/10 last:border-r-0"
              >
                <span
                  className={`block text-[0.7rem] tracking-[0.14em] uppercase font-medium tabular-nums transition-colors ${
                    active ? "text-brass-soft" : "text-cream/35"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`block mt-1 font-serif text-lg sm:text-xl transition-colors ${
                    active ? "text-cream" : "text-cream/45"
                  }`}
                >
                  {s.lineLabel}
                </span>
                <span
                  className={`block text-[0.8125rem] transition-colors ${
                    active ? "text-cream/70" : "text-cream/30"
                  }`}
                >
                  {s.lineSub}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
