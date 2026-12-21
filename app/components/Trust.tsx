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
    <section className="border-b border-border bg-cream">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col divide-y divide-border lg:flex-row lg:divide-y-0 lg:divide-x">
          {ITEMS.map((item, i) => (
            <motion.p
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="flex-1 py-5 lg:px-6 first:lg:pl-0 text-base sm:text-[1.0625rem] leading-snug text-ink-soft"
            >
              {item}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
