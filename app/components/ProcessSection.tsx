"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    title: "Proyecto",
    description:
      "Analizamos en conjunto qué opciones de domótica se adaptan mejor a lo que buscás. Adaptamos el proyecto y la ingeniería de tu obra para que quede todo listo para la implementación.",
  },
  {
    title: "Instalación y programación",
    description:
      "Ejecutamos la instalación y configuración de todos los dispositivos. Hacemos la puesta a punto y la programación a medida de cada escena.",
  },
  {
    title: "Postventa",
    description:
      "Nuestro servicio postventa es online todos los días de la semana, o presencial de lunes a viernes. Todos nuestros productos tienen garantía oficial.",
  },
];

export function ProcessSection() {
  return (
    <section id="como-trabajamos" className="py-20 sm:py-32 scroll-mt-16">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 flex flex-col gap-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4"
        >
          <span className="h-px w-10 bg-brass" />
          <span className="text-[0.8125rem] tracking-[0.3em] uppercase text-brass font-semibold">
            Cómo trabajamos
          </span>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-x-10 gap-y-12 border-t border-border">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="pt-9 flex flex-col gap-4"
            >
              <span className="font-serif italic text-6xl sm:text-7xl leading-none text-brass">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif italic text-[1.75rem] text-ink">{step.title}</h3>
              <p className="text-base sm:text-[1.0625rem] leading-relaxed text-ink-soft">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
