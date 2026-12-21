"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const ITEMS = [
  {
    image: "/domotica-iluminacion-ambiente-v1.webp",
    alt: "Living con pantalla integrada y audio distribuido",
    title: "Ver",
    description:
      "Activá una escena y la sala se prepara sola: bajan las cortinas, se enciende la pantalla.",
    big: true,
  },
  {
    image: "/domotica-hub-v1.webp",
    alt: "Panel de control domótico integrado a la pared",
    title: "Escuchar",
    description: "Audio distribuido por ambientes, con un solo toque desde el celular.",
  },
  {
    image: "/domotica-videoportero-v1.webp",
    alt: "Videoportero inteligente con monitor interior",
    title: "Cuidar",
    description: "Notificaciones ante eventos de tu casa, estés donde estés.",
  },
  {
    image: "/domotica-iluminacion-switch-v1.webp",
    alt: "Panel de luces inteligente junto a la cocina",
    title: "Iluminar",
    description: "Escenas a medida, sin recorrer la casa para apagar todo.",
  },
  {
    image: "/domotica-termostato-v1.webp",
    alt: "Termostato inteligente en la pared",
    title: "Climatizar",
    description: "Programá la temperatura antes de llegar, ambiente por ambiente.",
  },
];

export function DomoticaPossibilities() {
  return (
    <section className="py-20 sm:py-32 bg-wine-dark text-cream">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 flex flex-col gap-10">
        <div className="flex items-center gap-4">
          <span className="h-px w-10 bg-brass-soft" />
          <span className="text-[0.8125rem] tracking-[0.3em] uppercase text-brass-soft font-semibold">
            Domótica para tu hogar
          </span>
        </div>
        <h2 className="font-serif italic text-[2.5rem] sm:text-6xl leading-[0.98] text-cream max-w-xl text-balance">
          Lo que tu casa puede hacer por vos
        </h2>

        {/* Bento: one large feature tile, four smaller tiles around it. */}
        <div className="grid grid-cols-1 sm:grid-cols-4 sm:grid-rows-2 gap-4 sm:h-[32rem] lg:h-[36rem]">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className={`relative overflow-hidden group h-64 sm:h-full ${
                item.big ? "sm:col-span-2 sm:row-span-2" : "sm:col-span-1 sm:row-span-1"
              }`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes={item.big ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 640px) 25vw, 100vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-dark/90 via-wine-dark/10 to-transparent" />
              <span className="absolute top-4 left-4 text-[0.7rem] tracking-[0.14em] uppercase text-brass-soft font-semibold tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3
                  className={`font-serif italic text-cream ${item.big ? "text-3xl sm:text-4xl mb-2" : "text-xl mb-1"}`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-border leading-snug ${item.big ? "text-base max-w-sm" : "text-[0.8125rem] hidden sm:block"}`}
                >
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
