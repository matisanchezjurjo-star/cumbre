"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, Fingerprint } from "lucide-react";
import { LogoMark } from "./Logo";

type Stage = "entering" | "accepted" | "opening" | "done";

const KEYS = [
  ["1", "2", "3"],
  ["4", "5", "6"],
  ["7", "8", "9"],
  ["*", "0", "#"],
];

const CODE = ["2", "5", "8", "0"];

const FIRST_TAP_DELAY = 350;
const TAP_INTERVAL = 380;
const PULSE_DURATION = 180;
const ACCEPT_DELAY = 420;
const ACCEPT_PAUSE = 550;
const DOOR_DURATION = 900;

export function IntroLock() {
  const [stage, setStage] = useState<Stage>("entering");
  const [tapCount, setTapCount] = useState(0);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const [seen] = useState(
    () =>
      typeof window !== "undefined" &&
      sessionStorage.getItem("cumbre-intro") === "1"
  );
  const skipIntro = reduceMotion === true || pathname !== "/" || seen;

  useEffect(() => {
    if (skipIntro) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    CODE.forEach((key, i) => {
      const t = FIRST_TAP_DELAY + i * TAP_INTERVAL;
      timers.push(
        setTimeout(() => {
          setActiveKey(key);
          setTapCount(i + 1);
        }, t)
      );
      timers.push(setTimeout(() => setActiveKey(null), t + PULSE_DURATION));
    });

    const lastTap = FIRST_TAP_DELAY + (CODE.length - 1) * TAP_INTERVAL;
    timers.push(setTimeout(() => setStage("accepted"), lastTap + ACCEPT_DELAY));

    return () => timers.forEach(clearTimeout);
  }, [skipIntro]);

  useEffect(() => {
    if (stage === "accepted") {
      const t = setTimeout(() => setStage("opening"), ACCEPT_PAUSE);
      return () => clearTimeout(t);
    }
    if (stage === "opening") {
      const t = setTimeout(() => {
        setStage("done");
        sessionStorage.setItem("cumbre-intro", "1");
      }, DOOR_DURATION);
      return () => clearTimeout(t);
    }
  }, [stage]);

  const visible = !skipIntro && stage !== "done";

  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  if (!visible) return null;

  const opening = stage === "opening";
  const accepted = stage === "accepted" || stage === "opening";

  return (
    <div
      className="fixed inset-0 z-[100] overflow-hidden cursor-pointer"
      onClick={() => setStage("opening")}
      aria-hidden="true"
    >
      <motion.div
        className="absolute inset-y-0 left-0 w-1/2 bg-wine-dark"
        animate={{ x: opening ? "-100%" : 0 }}
        transition={{ duration: DOOR_DURATION / 1000, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2 bg-wine-dark"
        animate={{ x: opening ? "100%" : 0 }}
        transition={{ duration: DOOR_DURATION / 1000, ease: [0.76, 0, 0.24, 1] }}
      />

      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center gap-5"
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        <LogoMark className="h-8 w-8" color="var(--cream)" />

        <div className="relative w-[156px] rounded-2xl p-[1.5px] bg-gradient-to-b from-brass-soft via-brass to-brass-soft/60 shadow-[0_14px_36px_rgba(0,0,0,0.55)]">
          <div className="relative overflow-hidden rounded-[13px] bg-gradient-to-br from-[#1c1613] to-[#0a0806] px-4 pt-4 pb-5">
            <div className="pointer-events-none absolute -inset-y-10 -left-16 w-20 rotate-12 bg-gradient-to-r from-transparent via-cream/[0.06] to-transparent" />

            <div className="relative mb-4 flex items-center justify-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                  accepted ? "bg-brass-soft" : "bg-cream/30"
                }`}
              />
              <span className="text-[0.55rem] tracking-[0.2em] uppercase text-cream/50">
                {accepted ? "Desbloqueada" : "Bloqueada"}
              </span>
            </div>

            <div className="relative h-[164px]">
              <AnimatePresence mode="wait">
                {!accepted ? (
                  <motion.div
                    key="keypad"
                    className="grid grid-cols-3 gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                  >
                    {KEYS.flat().map((k) => {
                      const isActive = activeKey === k;
                      return (
                        <div
                          key={k}
                          className={`flex h-8 w-8 items-center justify-center rounded-full border text-[0.8rem] transition-all duration-150 ${
                            isActive
                              ? "scale-110 border-brass-soft text-cream shadow-[0_0_12px_rgba(201,168,118,0.65)]"
                              : "scale-100 border-cream/20 text-cream/45"
                          }`}
                        >
                          {k}
                        </div>
                      );
                    })}
                  </motion.div>
                ) : (
                  <motion.div
                    key="check"
                    className="flex h-full items-center justify-center"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 340, damping: 16 }}
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-brass-soft/60 bg-brass-soft/10">
                      <Check size={24} className="text-brass-soft" strokeWidth={2} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              {CODE.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 w-1.5 rounded-full border transition-colors duration-150 ${
                    i < tapCount || accepted
                      ? "border-brass-soft bg-brass-soft"
                      : "border-cream/30 bg-transparent"
                  }`}
                />
              ))}
            </div>

            <div className="mt-4 flex justify-center border-t border-cream/10 pt-4">
              <Fingerprint
                size={17}
                className={accepted ? "text-brass-soft" : "text-cream/25"}
                strokeWidth={1.5}
              />
            </div>
          </div>
        </div>

        <span className="text-[0.65rem] tracking-[0.18em] uppercase text-cream/70">
          {accepted ? "Acceso concedido" : "Ingresando código"}
        </span>
      </motion.div>
    </div>
  );
}
