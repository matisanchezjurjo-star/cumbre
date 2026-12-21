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
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 70]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex items-end min-h-[100svh] sm:min-h-[92vh] overflow-hidden bg-wine-dark"
    >
      <motion.div style={{ y: parallaxY }} className="absolute inset-0 -top-[8%]">
        <Image
          src="/hero-smart-living-v1.webp"
          alt="Living inteligente con panel de control integrado"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-wine-dark/85 via-wine-dark/20 to-wine-dark/10" />
      </motion.div>

      <div className="relative w-full mx-auto max-w-6xl px-5 sm:px-8 pb-14 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col gap-6 max-w-[600px]"
        >
          <h1 className="font-serif text-[2.6rem] sm:text-6xl lg:text-[4.25rem] leading-[1.02] tracking-[-0.015em] text-cream text-balance">
            Tu casa, controlada desde un botón
          </h1>
          <p className="text-[1.0625rem] sm:text-lg leading-relaxed text-cream/85 text-pretty max-w-[480px]">
            Proyectamos, instalamos y programamos la domótica de tu casa, de
            punta a punta.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={PRIMARY_CTA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-12 bg-wine text-cream-soft hover:bg-wine-dark transition-colors text-[0.9375rem] font-semibold px-6 whitespace-nowrap"
            >
              Pedí tu propuesta
            </a>
            <Link
              href="#proyectos"
              className="inline-flex items-center justify-center min-h-12 border border-cream/60 text-cream hover:bg-cream hover:text-wine transition-colors text-[0.9375rem] font-semibold px-6 whitespace-nowrap"
            >
              Ver antes y después
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
