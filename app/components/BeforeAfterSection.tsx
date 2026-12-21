"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

export function BeforeAfterSection() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 0 : 40, reduceMotion ? 0 : -40]);

  return (
    <section id="proyectos" className="py-20 sm:py-32 scroll-mt-16">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 flex flex-col gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4"
        >
          <span className="h-px w-10 bg-brass" />
          <span className="text-[0.8125rem] tracking-[0.3em] uppercase text-brass font-semibold">
            Antes y después
          </span>
        </motion.div>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-16 items-center">
          <motion.div
            ref={ref}
            style={{ y }}
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <BeforeAfterSlider
              before="/domotica-antes-v1.webp"
              after="/domotica-despues-v1.webp"
              beforeAlt="Living con iluminación de techo plana, sin domótica"
              afterAlt="Mismo living con iluminación integral instalada por Cumbre"
              className="aspect-[4/5] sm:aspect-[16/10]"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-5"
          >
            <h2 className="font-serif italic text-[2.5rem] sm:text-5xl leading-[1] text-wine text-balance">
              Un mismo living, dos versiones
            </h2>
            <p className="text-base sm:text-[1.0625rem] leading-relaxed text-ink-soft max-w-[420px]">
              De una luz de techo plana a iluminación integral con escenas
              cálidas en cada mueble. Mismo ambiente, controlado desde un
              botón — deslizá para ver la diferencia.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
