"use client";

import { useRef, type ReactNode, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

interface Props {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost";
  className?: string;
  ariaLabel?: string;
}

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "solid",
  className = "",
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const onMove = (e: PointerEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const styles =
    variant === "solid"
      ? "bg-ember text-void hover:bg-[#ff6a26]"
      : "border hairline text-bone hover:border-ember/60";

  const inner = (
    <motion.span
      style={{ x: sx, y: sy }}
      className={`inline-flex items-center gap-3 px-7 py-4 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 whitespace-nowrap active:scale-[0.98] ${styles}`}
    >
      {children}
    </motion.span>
  );

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`inline-block ${className}`}
    >
      {href ? (
        <a href={href} aria-label={ariaLabel} onClick={onClick} className="inline-block">
          {inner}
        </a>
      ) : (
        <button type="button" aria-label={ariaLabel} onClick={onClick} className="inline-block">
          {inner}
        </button>
      )}
    </div>
  );
}
