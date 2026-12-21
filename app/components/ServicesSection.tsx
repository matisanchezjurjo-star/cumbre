"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { Eyebrow } from "./ui/Typography";

const SECONDARY = [
  {
    line: "Cumbre Constructoras",
    title: "Constructoras y Obra",
    description:
      "Trabajamos junto a constructoras y desarrolladores para equipar edificios y viviendas con tecnología desde la etapa de obra.",
    image: "/hero-domotica-fence-v1.webp",
    alt: "Cerco perimetral inteligente",
    href: "/cumbre-constructoras",
  },
  {
    line: "Cumbre Empresas",
    title: "Equipamiento para hogar y empresa",
    description:
      "Hornos, anafes, heladeras, climatización, lavado y TV de Samsung, TCL y Longvie, con garantía oficial y provisión en volumen para oficinas.",
    image: "/hero-smart-office-v1.webp",
    alt: "Oficina moderna equipada",
    href: "/empresas",
  },
];

export function ServicesSection() {
  return (
    <section id="servicios" className="py-[72px] sm:py-28 bg-cream">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col gap-14">
        <SectionHeading
          eyebrow="Más allá del hogar"
          title="También equipamos tu obra o tu empresa"
          description="Si tu proyecto es una construcción en desarrollo o una oficina, tenemos una línea pensada para cada caso."
        />

        <div className="grid md:grid-cols-2 gap-7 lg:gap-12">
          {SECONDARY.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link href={s.href} className="group flex flex-col gap-3 pt-8 text-ink">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <Eyebrow className="pt-2">{s.line}</Eyebrow>
                <span className="font-serif text-2xl text-ink">{s.title}</span>
                <span className="text-base sm:text-[1.0625rem] leading-relaxed text-ink-soft">
                  {s.description}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
