"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

// The "line + label" mark used above a section's heading. `tone` picks the
// brass shade for contrast (inverted = dark/photo backgrounds), and
// `animate` picks how it enters: scroll-triggered (most sections), on
// mount (Hero, above the fold), or none (sections that animate the whole
// block they sit in instead).
export function SectionEyebrow({
  children,
  tone = "default",
  animate = "scroll",
  className = "",
}: {
  children: ReactNode;
  tone?: "default" | "inverted";
  animate?: "scroll" | "mount" | "none";
  className?: string;
}) {
  const lineColor = tone === "inverted" ? "bg-brass-soft" : "bg-brass";
  const textColor = tone === "inverted" ? "text-brass-soft" : "text-brass";
  const content = (
    <>
      <span className={`h-px w-10 ${lineColor}`} />
      <span className={`text-[0.8125rem] tracking-[0.3em] uppercase font-semibold ${textColor}`}>
        {children}
      </span>
    </>
  );
  const wrapperClassName = `flex items-center gap-4 ${className}`;

  if (animate === "none") {
    return <div className={wrapperClassName}>{content}</div>;
  }
  if (animate === "mount") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className={wrapperClassName}
      >
        {content}
      </motion.div>
    );
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={wrapperClassName}
    >
      {content}
    </motion.div>
  );
}
