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

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif font-normal italic text-[3.1rem] sm:text-8xl lg:text-[7.5rem] leading-[0.92] tracking-[-0.02em] text-cream max-w-[1180px] text-balance"
        >
          Tu casa, controlada
          <br />
          desde un botón
        </motion.h1>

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
