"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const ITEMS = [
  {
    image: "/domotica-iluminacion-ambiente-v1.webp",
    alt: "Living con pantalla integrada y audio distribuido",
    title: "Ver",
    description:
      "Activá una escena y la sala se prepara sola: bajan las cortinas, se enciende la pantalla.",
  },
  {
    image: "/domotica-hub-v1.webp",
    alt: "Panel de control domótico integrado a la pared",
    title: "Escuchar",
    description:
      "Audio distribuido por ambientes o en toda la casa, con un solo toque desde el celular.",
  },
  {
    image: "/domotica-videoportero-v1.webp",
    alt: "Videoportero inteligente con monitor interior",
    title: "Cuidar",
    description:
      "Notificaciones ante eventos de tu casa, para que estés al tanto estés donde estés.",
  },
  {
    image: "/domotica-iluminacion-switch-v1.webp",
    alt: "Panel de luces inteligente junto a la cocina",
    title: "Iluminar",
    description:
      "Escenas de iluminación a medida, sin recorrer la casa para apagar todo antes de salir.",
  },
  {
    image: "/domotica-termostato-v1.webp",
    alt: "Termostato inteligente en la pared",
    title: "Climatizar",
    description:
      "Programá la temperatura antes de llegar, ambiente por ambiente, desde el celular.",
  },
];

export function DomoticaPossibilities() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = cards.indexOf(entry.target as HTMLElement);
            if (idx !== -1) setActive(idx);
            break;
          }
        }
      },
      { root: track, threshold: 0.6 }
    );

    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-20 sm:py-32 bg-wine-dark text-cream">
      <div className="mx-auto max-w-[1400px] flex flex-col gap-12">
        <div className="px-5 sm:px-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="font-serif italic text-[2.5rem] sm:text-6xl lg:text-7xl leading-[0.98] text-cream max-w-xl text-balance"
          >
            Lo que tu casa puede hacer por vos
          </motion.h2>
          <p className="text-base sm:text-[1.0625rem] leading-relaxed text-border max-w-xs">
            Un solo sistema, cinco formas de vivirlo distinto.
          </p>
        </div>

        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 sm:px-10 sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:overflow-visible"
        >
          {ITEMS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="shrink-0 w-[72%] sm:w-auto snap-start flex flex-col gap-4"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 72vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wine-dark/90 via-wine-dark/5 to-transparent" />
                <span className="absolute top-4 left-4 text-[0.7rem] tracking-[0.14em] uppercase text-brass-soft font-semibold tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="absolute bottom-4 left-4 right-4 font-serif italic text-2xl sm:text-[1.75rem] text-cream">
                  {item.title}
                </h3>
              </div>
              <p className="text-[0.9375rem] leading-relaxed text-border">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center gap-2 sm:hidden">
          {ITEMS.map((item, i) => (
            <span
              key={item.title}
              className={`h-1.5 transition-all ${
                i === active ? "w-5 bg-brass-soft" : "w-1.5 bg-cream/25"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
