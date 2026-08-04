"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

/*
 * A trailing ring that augments (never replaces) the native cursor.
 * Grows over elements tagged data-cursor="view".
 */
export default function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 400, damping: 35, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 400, damping: 35, mass: 0.6 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement | null;
      setZoomed(Boolean(target?.closest("[data-cursor='view']")));
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      style={{ left: sx, top: sy }}
      className="pointer-events-none fixed z-[90] -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        animate={{
          width: zoomed ? 72 : 28,
          height: zoomed ? 72 : 28,
          opacity: zoomed ? 1 : 0.55,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ember/70"
        style={{ position: "absolute" }}
      >
        {zoomed && (
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-ember">
            View
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
