"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  MonitorPlay,
  Volume2,
  ShieldCheck,
  Lightbulb,
  Thermometer,
} from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";

const ITEMS = [
  {
    icon: MonitorPlay,
    title: "Ver",
    description:
      "Activá una escena y la sala se prepara sola: bajan las cortinas, se enciende la pantalla.",
  },
  {
    icon: Volume2,
    title: "Escuchar",
    description:
      "Audio distribuido por ambientes o en toda la casa, con un solo toque desde el celular.",
  },
  {
    icon: ShieldCheck,
    title: "Cuidar",
    description:
      "Notificaciones ante eventos de tu casa, para que estés al tanto estés donde estés.",
  },
  {
    icon: Lightbulb,
    title: "Iluminar",
    description:
      "Escenas de iluminación a medida, sin recorrer la casa para apagar todo antes de salir.",
  },
  {
    icon: Thermometer,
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
    <section className="py-[72px] sm:py-28 bg-wine-dark text-cream">
      <div className="mx-auto max-w-6xl flex flex-col gap-10">
        <div className="px-5 sm:px-8">
          <SectionHeading
            eyebrow="Domótica para tu hogar"
            title="Lo que tu casa puede hacer por vos"
            description="Un solo sistema, cinco formas de vivirlo distinto."
            tone="inverted"
          />
        </div>

        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory px-5 sm:px-8 sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:overflow-visible"
        >
          {ITEMS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="shrink-0 w-[78%] sm:w-auto snap-start border border-wine bg-wine-dark px-6 py-7 flex flex-col gap-4"
              >
                <Icon size={28} className="text-brass-soft" strokeWidth={1.5} />
                <h3 className="font-serif text-2xl text-cream">{item.title}</h3>
                <p className="text-base sm:text-[1.0625rem] leading-relaxed text-border">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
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
