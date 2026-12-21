"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { waLink } from "../lib/constants";

const SIZES = ["Chica (2-3 ambientes)", "Mediana (4-6 ambientes)", "Grande (7+ ambientes)"];
const FEATURES = ["Iluminación", "Seguridad y cámaras", "Climatización", "Audio y video"];

function tierFor(size: string, features: string[]): string {
  const weight = SIZES.indexOf(size) + features.length;
  if (weight <= 2) return "Proyecto esencial";
  if (weight <= 4) return "Proyecto completo";
  return "Proyecto premium";
}

export function QuickEstimator() {
  const [size, setSize] = useState(SIZES[1]);
  const [features, setFeatures] = useState<string[]>(["Iluminación", "Seguridad y cámaras"]);

  function toggleFeature(f: string) {
    setFeatures((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]));
  }

  const tier = tierFor(size, features);
  const message = [
    "Hola Cumbre! Quiero una propuesta para mi casa:",
    `Tamaño: ${size}`,
    `Quiero automatizar: ${features.length ? features.join(", ") : "a definir"}`,
  ].join("\n");

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="bg-wine text-cream grid lg:grid-cols-2 gap-10 lg:gap-16 p-7 sm:p-12 lg:p-16">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <span className="h-px w-10 bg-brass-soft" />
              <span className="text-[0.8125rem] tracking-[0.3em] uppercase text-brass-soft font-semibold">
                A medida
              </span>
            </div>
            <h2 className="font-serif italic text-[2.25rem] sm:text-5xl leading-[1.02] text-cream text-balance">
              Armá un primer borrador de tu proyecto
            </h2>
            <p className="text-base sm:text-[1.0625rem] leading-relaxed text-cream/80 max-w-[420px]">
              Elegí el tamaño de tu casa y qué querés automatizar — te armamos
              una propuesta real por WhatsApp a partir de esto.
            </p>
          </div>

          <div className="flex flex-col gap-7">
            <div className="flex flex-col gap-3">
              <span className="text-[0.8125rem] font-semibold text-cream/70 uppercase tracking-wide">
                Tamaño de tu casa
              </span>
              <div className="flex flex-col gap-2">
                {SIZES.map((s) => {
                  const on = s === size;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      aria-pressed={on}
                      className={`text-left min-h-12 px-4 flex items-center border text-[0.9375rem] font-medium transition-colors ${
                        on
                          ? "bg-cream text-wine border-cream"
                          : "border-cream/30 text-cream hover:border-cream/60"
                      }`}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[0.8125rem] font-semibold text-cream/70 uppercase tracking-wide">
                Qué querés automatizar
              </span>
              <div className="flex flex-wrap gap-2">
                {FEATURES.map((f) => {
                  const on = features.includes(f);
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() => toggleFeature(f)}
                      aria-pressed={on}
                      className={`min-h-12 px-4 flex items-center border text-[0.9375rem] font-medium transition-colors ${
                        on
                          ? "bg-cream text-wine border-cream"
                          : "border-cream/30 text-cream hover:border-cream/60"
                      }`}
                    >
                      {f}
                    </button>
                  );
                })}
              </div>
            </div>

            <motion.div
              key={tier}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-1 border-t border-cream/20 pt-5"
            >
              <span className="text-[0.75rem] uppercase tracking-[0.14em] text-brass-soft font-semibold">
                Esto encaja en
              </span>
              <span className="font-serif italic text-2xl text-cream">{tier}</span>
            </motion.div>

            <a
              href={waLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-12 bg-cream text-wine hover:bg-cream-soft transition-colors text-[0.9375rem] font-semibold px-7 self-start"
            >
              Pedí esta propuesta por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
