"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const SECONDARY = [
  {
    line: "Cumbre Constructoras",
    title: "Constructoras y obra",
    description:
      "Equipamos edificios y viviendas con tecnología desde la etapa de obra, junto a constructoras y desarrolladores.",
    image: "/hero-domotica-fence-v1.webp",
    alt: "Cerco perimetral inteligente",
    href: "/cumbre-constructoras",
  },
  {
    line: "Cumbre Empresas",
    title: "Equipamiento para empresas",
    description:
      "Hornos, anafes, heladeras, climatización, lavado y TV de Samsung, TCL y Longvie, con garantía oficial y provisión en volumen.",
    image: "/hero-smart-office-v1.webp",
    alt: "Oficina moderna equipada",
    href: "/empresas",
  },
];

export function ServicesSection() {
  return (
    <section id="servicios" className="py-20 sm:py-32 bg-cream">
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
            Más allá del hogar
          </span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {SECONDARY.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Link href={s.href} className="group relative block aspect-[4/5] sm:aspect-[5/6] overflow-hidden">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover group-hover:scale-[1.04] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wine-dark/90 via-wine-dark/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 flex flex-col gap-3">
                  <span className="text-[0.75rem] tracking-[0.2em] uppercase text-brass-soft font-semibold">
                    {s.line}
                  </span>
                  <h3 className="font-serif italic text-3xl sm:text-4xl text-cream leading-[1.02]">
                    {s.title}
                  </h3>
                  <p className="text-[0.9375rem] leading-relaxed text-cream/80 max-w-sm">
                    {s.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
