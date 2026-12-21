"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { waLink } from "../lib/constants";

const PRIMARY_CTA_LINK = waLink(
  "Hola Cumbre! Quiero pedir una propuesta de domótica para mi casa."
);

export function Hero() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex flex-col justify-end min-h-[100svh] overflow-hidden bg-wine-dark"
    >
      <motion.div style={{ y: parallaxY }} className="absolute inset-0 -top-[10%]">
        <Image
          src="/hero-smart-living-v1.webp"
          alt="Living inteligente con panel de control integrado"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-wine-dark via-wine-dark/35 to-wine-dark/5" />
      </motion.div>

      {/* fade the bottom edge into the continuous cream page below */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-cream-soft to-transparent" />

      {/* Floating live-status card — a glass panel over the photo, as if the
          house's own scene controller were visible on screen. */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.9 }}
        className="hidden sm:flex absolute top-24 right-6 lg:right-10 flex-col gap-2.5 bg-cream/10 backdrop-blur-md border border-cream/20 px-5 py-4 w-[220px]"
      >
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass-soft opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brass-soft" />
          </span>
          <span className="text-[0.7rem] tracking-[0.14em] uppercase text-cream/70 font-semibold">
            Escena activa
          </span>
        </div>
        <p className="font-serif italic text-xl text-cream">Llegada</p>
        <div className="flex flex-col gap-1 text-[0.8rem] text-cream/65">
          <div className="flex justify-between">
            <span>Luces</span>
            <span className="text-cream/90">80%</span>
          </div>
          <div className="flex justify-between">
            <span>Puerta</span>
            <span className="text-cream/90">Cerrada</span>
          </div>
          <div className="flex justify-between">
            <span>Clima</span>
            <span className="text-cream/90">22°</span>
          </div>
        </div>
      </motion.div>

      <div className="relative w-full mx-auto max-w-[1400px] px-5 sm:px-10 pb-16 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-6 sm:mb-9"
        >
          <span className="h-px w-10 bg-brass-soft" />
          <span className="text-[0.75rem] sm:text-[0.8125rem] tracking-[0.3em] uppercase text-brass-soft font-semibold">
            Domótica de autor
          </span>
        </motion.div>

        <h1 className="font-serif font-normal italic text-[3.1rem] sm:text-8xl lg:text-[7.5rem] leading-[0.92] tracking-[-0.02em] text-cream max-w-[1180px] text-balance">
          <span className="block overflow-hidden">
            {"Tu casa, controlada".split(" ").map((word, i) => (
              <motion.span
                key={word}
                initial={reduceMotion ? false : { y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-[0.28em]"
              >
                {word}
              </motion.span>
            ))}
          </span>
          <span className="block overflow-hidden">
            {"desde un botón".split(" ").map((word, i) => (
              <motion.span
                key={word}
                initial={reduceMotion ? false : { y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 0.38 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-[0.28em]"
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8"
        >
          <p className="text-[1.0625rem] sm:text-xl leading-relaxed text-cream/80 max-w-[420px] text-pretty">
            Proyectamos, instalamos y programamos la domótica de tu casa, de
            punta a punta.
          </p>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={PRIMARY_CTA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[52px] bg-wine text-cream-soft hover:bg-cream hover:text-wine transition-colors text-[0.9375rem] font-semibold px-7 whitespace-nowrap"
            >
              Pedí tu propuesta
            </a>
            <Link
              href="#proyectos"
              className="inline-flex items-center justify-center min-h-[52px] border border-cream/50 text-cream hover:bg-cream hover:text-wine hover:border-cream transition-colors text-[0.9375rem] font-semibold px-7 whitespace-nowrap"
            >
              Ver antes y después
            </Link>
          </div>
        </motion.div>
      </div>

      {!reduceMotion && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ opacity: { duration: 1, delay: 1 }, y: { duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 1.2 } }}
          className="hidden sm:flex absolute bottom-7 right-10 flex-col items-center gap-2 text-cream/60"
        >
          <span className="text-[0.65rem] tracking-[0.25em] uppercase [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="h-10 w-px bg-cream/40" />
        </motion.div>
      )}
    </section>
  );
}
