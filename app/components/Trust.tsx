"use client";

import { motion } from "framer-motion";

const ITEMS = [
  "Proyecto, instalación y postventa con un solo interlocutor",
  "Productos originales con garantía oficial",
  "Postventa todos los días",
  "Atención humana por WhatsApp, sin bots",
];

export function Trust() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="flex flex-col divide-y divide-border lg:flex-row lg:divide-y-0 lg:divide-x">
          {ITEMS.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="flex-1 py-7 lg:px-7 first:lg:pl-0 flex flex-col gap-2"
            >
              <span className="font-serif italic text-3xl text-brass leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-base sm:text-[1.0625rem] leading-snug text-ink">
                {item}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
