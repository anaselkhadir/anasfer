"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "../MagneticButton";
import { buildStructure } from "./structure";

gsap.registerPlugin(ScrollTrigger);

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_70%,#131317_0%,#0b0b0c_65%)]" />
  ),
});

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export default function Hero() {
  const wrap = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const mid = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [staticMode, setStaticMode] = useState(false);

  const partCount = useMemo(() => buildStructure().length, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStaticMode(true);
      if (title.current) title.current.style.opacity = "1";
      return;
    }
    const el = wrap.current;
    if (!el) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: isMobile ? "+=2600" : "+=4400",
      pin: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        const t = self.progress;
        progressRef.current = t;

        if (title.current) {
          const o = clamp01(1 - t / 0.13);
          title.current.style.opacity = String(o);
          title.current.style.transform = `translateY(${t * -140}px)`;
          title.current.style.pointerEvents = o > 0.4 ? "auto" : "none";
        }
        if (mid.current) {
          const inO = clamp01((t - 0.36) / 0.07);
          const outO = clamp01((0.66 - t) / 0.07);
          mid.current.style.opacity = String(Math.min(inO, outO));
        }
        if (bar.current) {
          bar.current.style.transform = `scaleY(${t})`;
        }
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section
      ref={wrap}
      id="top"
      aria-label="ANAS FER, premium metallic structures"
      className="relative h-[100dvh] overflow-hidden"
    >
      <HeroScene progressRef={progressRef} />

      {/* Title block, bottom-left over the structure */}
      <div
        ref={title}
        className="absolute bottom-[9dvh] left-5 z-10 md:left-12"
        style={{ opacity: staticMode ? 1 : undefined }}
      >
        <h1 className="display text-bone text-[clamp(2.6rem,9.6vw,8.2rem)] leading-[0.9]">
          Steel,
          <br />
          <span className="text-ember">Engineered.</span>
        </h1>
        <p className="mt-6 max-w-[420px] text-[15px] leading-relaxed text-steel">
          Premium metallic structures from Casablanca. Twenty years of
          precision fabrication.
        </p>
        <div className="mt-8">
          <MagneticButton href="#contact">Request a quotation</MagneticButton>
        </div>
      </div>

      {/* Exploded-state caption */}
      <div
        ref={mid}
        className="pointer-events-none absolute right-5 top-1/2 z-10 max-w-[420px] -translate-y-1/2 text-right opacity-0 md:right-14"
      >
        <h2 className="display text-4xl text-bone md:text-6xl">
          Precision is
          <br />
          the product.
        </h2>
        <p className="mt-5 font-[family-name:var(--font-mono)] text-[13px] text-steel">
          {partCount} components, each engineered to return to place.
        </p>
      </div>

      {/* Timeline progress, functional status of the pinned sequence */}
      {!staticMode && (
        <div
          aria-hidden
          className="absolute bottom-[10dvh] right-5 top-[14dvh] z-10 w-px bg-iron md:right-7"
        >
          <div
            ref={bar}
            className="h-full w-full origin-top bg-ember"
            style={{ transform: "scaleY(0)" }}
          />
        </div>
      )}
    </section>
  );
}
