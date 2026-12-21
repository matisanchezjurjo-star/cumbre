"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

export function BeforeAfterSection() {
  return (
    <section id="proyectos" className="py-[72px] sm:py-28 scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col gap-10">
        <SectionHeading
          eyebrow="Antes y después"
          title="Un mismo living, dos versiones"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-2 gap-8 items-center"
        >
          <BeforeAfterSlider
            before="/domotica-antes-v1.webp"
            after="/domotica-despues-v1.webp"
            beforeAlt="Living con iluminación de techo plana, sin domótica"
            afterAlt="Mismo living con iluminación integral instalada por Cumbre"
            className="aspect-[4/5] sm:aspect-[16/11]"
          />
          <p className="text-[1.0625rem] leading-relaxed text-ink-soft max-w-[460px]">
            De una luz de techo plana a iluminación integral con escenas
            cálidas en cada mueble. Mismo ambiente, controlado desde un
            botón — deslizá para ver la diferencia.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
