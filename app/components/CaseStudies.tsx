"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Eyebrow } from "./ui/Typography";

// TODO: replace with real projects. Put photos in /public/proyectos/ and
// set `image`. While `image` is null a neutral placeholder is shown.
// Set SHOW_CASE_STUDIES to false to hide the section until content is ready.
const SHOW_CASE_STUDIES = true;

const CASES: {
  kind: string;
  title: string;
  scope: string;
  quote: string;
  image: string | null;
}[] = [
  {
    kind: "Casa · [Barrio, ciudad]",
    title: "[Nombre del proyecto]",
    scope: "[Qué instalamos: iluminación por escenas, climatización, cerradura inteligente…]",
    quote: "[Frase del cliente]",
    image: null,
  },
  {
    kind: "Obra · [Desarrollo, ciudad]",
    title: "[Nombre del proyecto]",
    scope: "[Qué instalamos: cerco perimetral, pre-instalación, equipamiento por unidad…]",
    quote: "[Frase del cliente]",
    image: null,
  },
];

export function CaseStudies() {
  if (!SHOW_CASE_STUDIES) return null;
  return (
    <section className="py-20 sm:py-32 bg-cream">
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
            Proyectos realizados
          </span>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-7 lg:gap-12">
          {CASES.map((c, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col gap-3.5"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                {c.image ? (
                  <Image src={c.image} alt={c.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-ink-soft">
                    Foto real del proyecto
                  </div>
                )}
              </div>
              <Eyebrow className="pt-1.5">{c.kind}</Eyebrow>
              <h3 className="font-serif italic text-[1.75rem] text-ink">{c.title}</h3>
              <p className="text-[0.9375rem] leading-relaxed text-ink-soft">{c.scope}</p>
              <p className="font-serif italic text-lg leading-normal text-wine border-t border-border pt-3.5">
                “{c.quote}”
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
